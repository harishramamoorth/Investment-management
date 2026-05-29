const Summary = require("../models/summary");
const IndividualSummary = require("../models/individualSummary");

const calculateAutoReturnsForYear = async (summaryId) => {
    try {
        const fySummary = await Summary.findById(summaryId);
        if (!fySummary) return { success: false, error: "Summary not found" };

        const yearParts = fySummary.year.split("-");
        const fyStart = fySummary.fyStartDate ? new Date(fySummary.fyStartDate) : new Date(`${yearParts[0]}-04-01`);
        const fyEnd = fySummary.fyEndDate ? new Date(fySummary.fyEndDate) : new Date(`${yearParts[1]}-03-31`);
        
        const totalDaysInFY = Math.round((fyEnd - fyStart) / (1000 * 60 * 60 * 24)) || 365;
        
        // ✅ EXACT FIX: Uses the assigned profit percentage (fallback to 19.22% historical average)
        const profitRate = fySummary.profitPercentage || 19.22;

        const investments = await IndividualSummary.find({ yearSummaryId: summaryId });
        if (investments.length === 0) return { success: true, message: "No investments to process" };

        const updates = investments.map(async (inv) => {
            const start = inv.agreementDate || inv.date;
            let daysActive = 0;

            if (start) {
                const effectiveStart = new Date(Math.max(new Date(start).getTime(), fyStart.getTime()));
                const effectiveEnd = inv.maturityDate ? new Date(Math.min(new Date(inv.maturityDate).getTime(), fyEnd.getTime())) : fyEnd;
                
                if (effectiveEnd > effectiveStart) {
                    daysActive = Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
                }
            }

            const principal = Number(inv.amount) || 0;
            
            // ✅ EXACT FIX: Principal × Rate × Duration 
            const actualReturn = principal * (profitRate / 100) * (daysActive / totalDaysInFY);

            inv.autoCalculatedReturn = actualReturn;
            return inv.save();
        });

        await Promise.all(updates);

        return { success: true, message: "Auto returns calculated successfully" };
    } catch (error) {
        console.error("Calculation Error:", error);
        return { success: false, error: error.message };
    }
};

const calculateAllReturns = async () => {
    try {
        const summaries = await Summary.find();
        for (const summary of summaries) {
            await calculateAutoReturnsForYear(summary._id);
        }
        return { success: true, message: "Recalculated for all years." };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

module.exports = { calculateAutoReturnsForYear, calculateAllReturns };