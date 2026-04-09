export const parseNumber = (val) => {
    if (val === null || val === undefined || val === "") return 0;
    if (typeof val === 'number') return val;
    const cleanStr = String(val).replace(/[^0-9.-]+/g, ""); 
    return Number(cleanStr) || 0;
};

// 🚀 FIX: This now strictly checks for both Strings and Booleans so "false" is correctly caught
export const checkBoolean = (value) => {
    if (value === undefined || value === null) return false;
    const str = String(value).toLowerCase().trim();
    return str === "true" || str === "yes" || str === "1";
};

export const parseId = (idStr) => {
    if (!idStr) return { base: "UNKNOWN", ver: 0, full: "UNKNOWN" };
    const cleanId = String(idStr).trim();
    const parts = cleanId.split('.');
    if (parts.length > 1) {
        const potentialVer = Number(parts[parts.length - 1]);
        if (!isNaN(potentialVer)) {
            const base = parts.slice(0, parts.length - 1).join('.');
            return { base, ver: potentialVer, full: cleanId };
        }
    }
    return { base: cleanId, ver: 0, full: cleanId };
};

// --- USED FOR MAIN DASHBOARD ---
export const processInvestmentData = (investments, sessionPaidIds = new Set()) => {
    const familyMap = {};

    investments.forEach(inv => {
        if (!inv.maturityDate) return;
        const rawId = inv.investId || inv.customId || inv.id || "NO-ID";
        const { base, ver, full } = parseId(rawId);
        
        if (!familyMap[base]) familyMap[base] = [];
        familyMap[base].push({ ...inv, parsedVer: ver, parsedFull: full });
    });

    let finalData = [];
    const stats = { overdue: 0, due_soon: 0, upcoming: 0, one_year: 0, future: 0, paid: 0, all: 0, total_paid_amount: 0 };
    const investorsSet = new Set();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const threeMonthsOut = new Date(today); threeMonthsOut.setDate(today.getDate() + 90);
    const sixMonthsOut = new Date(today); sixMonthsOut.setDate(today.getDate() + 180);
    const oneYearOut = new Date(today); oneYearOut.setDate(today.getDate() + 365);

    Object.values(familyMap).forEach(group => {
        group.sort((a, b) => a.parsedVer - b.parsedVer);
        const latestRecord = group[group.length - 1]; 

        const uniqueKey = latestRecord._id || latestRecord.parsedFull;
        let investorName = latestRecord.investorId?.name || latestRecord.nomineeName || latestRecord.investorName || "Unknown";
        investorsSet.add(investorName);

        let initialInvestment = 0;
        group.forEach(inv => {
            const isReinvested = checkBoolean(inv.reinvested);
            const invAmount = parseNumber(inv.amount) || parseNumber(inv.principal);
            if (!isReinvested && invAmount > initialInvestment) {
                initialInvestment = invAmount;
            }
        });
        if (initialInvestment === 0) {
            const nonZeroAmounts = group.map(inv => parseNumber(inv.amount) || parseNumber(inv.principal)).filter(a => a > 0);
            if (nonZeroAmounts.length > 0) initialInvestment = Math.min(...nonZeroAmounts);
        }

        let reinvestedToPrincipal = 0;
        let totalReturns = 0;
        let totalPaidInvestment = 0;
        let totalPaidReturnsActual = 0;

        group.forEach(inv => {
            const isReinvested = checkBoolean(inv.reinvested);
            const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
            const rAmount = parseNumber(inv.reinvestedAmount);

            if (isReinvested && shouldAddToPrincipal) {
                reinvestedToPrincipal += rAmount;
            }

            totalReturns += parseNumber(inv.consolidatedProfit) || parseNumber(inv.returnsOnInvestment) || parseNumber(inv.totalReturns);

            const isPaid = checkBoolean(inv.status);
            const shouldDeduct = inv.deductFromTotal === undefined || inv.deductFromTotal === null ? true : checkBoolean(inv.deductFromTotal);
            
            if (isPaid && shouldDeduct) {
                totalPaidInvestment += parseNumber(inv.paidInvestmentAmount);
                totalPaidReturnsActual += parseNumber(inv.paidReturnsAmount);
            }
        });

        const principal = initialInvestment + reinvestedToPrincipal;
        const totalPayable = principal + totalReturns;
        
        let actualPaidAmount = totalPaidInvestment + totalPaidReturnsActual;

        const netInvestment = Math.max(0, principal - totalPaidInvestment);
        const netReturns = Math.max(0, totalReturns - totalPaidReturnsActual);
        let balanceDue = netInvestment + netReturns;

        const isLocallyPaid = sessionPaidIds.has(uniqueKey);
        if (isLocallyPaid) {
            actualPaidAmount += balanceDue;
            totalPaidInvestment += netInvestment;
            totalPaidReturnsActual += netReturns;
            balanceDue = 0;
        }

        stats.total_paid_amount += actualPaidAmount;
        const isFullyPaid = balanceDue <= 0;

        const mDate = new Date(latestRecord.maturityDate);
        mDate.setHours(0, 0, 0, 0);
        const daysDiff = Math.ceil((mDate - today) / (1000 * 60 * 60 * 24));

        let category = 'future';
        if (isFullyPaid) {
            category = 'paid';
            stats.paid += actualPaidAmount; 
        } else {
            if (mDate < today) category = 'overdue';
            else if (mDate <= threeMonthsOut) category = 'due_soon';
            else if (mDate <= sixMonthsOut) category = 'upcoming';
            else if (mDate <= oneYearOut) category = 'one_year'; 

            stats[category] += balanceDue;
            stats.all += balanceDue; 
        }

        finalData.push({
            ...latestRecord,
            uniqueKey,
            investorName,
            mDate,
            daysDiff,
            principal,
            returns: totalReturns,
            totalPaidInvestment,
            totalPaidReturnsActual,
            totalPayable,
            actualPaidAmount,
            balanceDue,
            isFullyPaid,
            displayAmount: isFullyPaid ? actualPaidAmount : balanceDue, 
            displayId: latestRecord.parsedFull,
            isReinvestment: latestRecord.parsedVer > 0,
            version: latestRecord.parsedVer,
            category
        });
    });

    finalData.sort((a, b) => {
        const priority = { overdue: 0, due_soon: 1, upcoming: 2, one_year: 3, future: 4, paid: 5 };
        if (priority[a.category] !== priority[b.category]) {
            return priority[a.category] - priority[b.category];
        }
        return a.mDate - b.mDate;
    });

    return { 
        processedData: finalData, 
        summaryStats: stats,
        uniqueInvestors: Array.from(investorsSet).sort()
    };
};

// --- USED STRICTLY FOR THE PAID INVESTMENTS PAGE ---
// --- USED STRICTLY FOR THE PAID INVESTMENTS PAGE ---
export const processPaidHistory = (investments) => {
    const investorGroups = {};
    const today = new Date();
    today.setHours(0,0,0,0);

    investments.forEach(inv => {
        if (!inv.investorId) return;
        const investorId = inv.investorId._id || inv.investorId;
        const investorName = inv.investorId.name || inv.investorName || inv.nomineeName || "Unknown";

        if (!investorGroups[investorId]) {
            investorGroups[investorId] = {
                investorName,
                investorId: inv.investorId,
                itemsMap: {}
            };
        }

        const investId = inv.investId || "NO-ID";
        if (!investorGroups[investorId].itemsMap[investId]) {
            investorGroups[investorId].itemsMap[investId] = [];
        }
        investorGroups[investorId].itemsMap[investId].push(inv);
    });

    const finalData = [];

    Object.values(investorGroups).forEach(group => {
        let tInv = 0, tRet = 0, tPInv = 0, tPRetActual = 0, tPRetVisible = 0;
        let paidIds = [];
        let unpaidCount = 0;
        let latestPaidDate = null;

        Object.entries(group.itemsMap).forEach(([investId, invList]) => {
            let initialInvestment = 0;
            let latestMaturityDate = null;
            
            invList.forEach(inv => {
                const isReinvested = checkBoolean(inv.reinvested);
                const currentAmount = parseNumber(inv.amount) || parseNumber(inv.principal);
                if (!isReinvested && currentAmount > initialInvestment) initialInvestment = currentAmount;
                if (inv.maturityDate && (!latestMaturityDate || new Date(inv.maturityDate) > new Date(latestMaturityDate))) {
                    latestMaturityDate = inv.maturityDate;
                }
            });

            let reinvestedToPrincipal = 0;
            let idTotalProfit = 0;
            let idPaidInv = 0;
            let idPaidRetActual = 0;
            let idPaidRetVisible = 0;
            let idIsPaid = false;
            let idLatestPaidDate = null;

            invList.forEach(inv => {
                const isReinvested = checkBoolean(inv.reinvested);
                const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
                const rAmount = parseNumber(inv.reinvestedAmount);

                if (isReinvested && shouldAddToPrincipal) reinvestedToPrincipal += rAmount;

                idTotalProfit += (parseNumber(inv.consolidatedProfit) || parseNumber(inv.returnsOnInvestment) || parseNumber(inv.totalReturns));

                const isPaid = checkBoolean(inv.status);
                const shouldDeduct = inv.deductFromTotal === undefined || inv.deductFromTotal === null ? true : checkBoolean(inv.deductFromTotal);
                const showReturnsOnDashboard = inv.showOnDashboard === undefined || inv.showOnDashboard === null ? true : checkBoolean(inv.showOnDashboard);

                if (isPaid) {
                    idIsPaid = true;
                    if (shouldDeduct) {
                        idPaidInv += parseNumber(inv.paidInvestmentAmount);
                        const pRet = parseNumber(inv.paidReturnsAmount);
                        idPaidRetActual += pRet;
                        
                        if (showReturnsOnDashboard) {
                            idPaidRetVisible += pRet;
                        }
                    }

                    const pInvDate = inv.paidInvestmentDate ? new Date(inv.paidInvestmentDate) : null;
                    const pRetDate = inv.paidReturnsDate ? new Date(inv.paidReturnsDate) : null;
                    if (pInvDate && (!idLatestPaidDate || pInvDate > idLatestPaidDate)) idLatestPaidDate = pInvDate;
                    if (pRetDate && (!idLatestPaidDate || pRetDate > idLatestPaidDate)) idLatestPaidDate = pRetDate;
                }
            });

            const idTotalInvestment = initialInvestment + reinvestedToPrincipal;
            
            tInv += idTotalInvestment;
            tRet += idTotalProfit;
            tPInv += idPaidInv;
            tPRetActual += idPaidRetActual;
            tPRetVisible += idPaidRetVisible;

            if (idLatestPaidDate && (!latestPaidDate || idLatestPaidDate > latestPaidDate)) {
                latestPaidDate = idLatestPaidDate;
            }

            const isMatured = latestMaturityDate ? new Date(latestMaturityDate) < today : false;

            // FIX IS HERE: Defining visibleAmount right before using it
            const visibleAmount = idPaidInv + idPaidRetVisible;
            
            if (visibleAmount > 0) {
                // Find the latest paid investment record in this group to grab the transaction details
                const latestInv = invList
                    .filter(record => checkBoolean(record.status))
                    .reduce((latest, current) => {
                        const latestDate = latest
                            ? new Date(latest.paidInvestmentDate || latest.paidReturnsDate || 0)
                            : new Date(0);
                        const currentDate = new Date(current.paidInvestmentDate || current.paidReturnsDate || 0);
                        return currentDate > latestDate ? current : latest;
                    }, null) || invList[invList.length - 1];

                paidIds.push({
                    displayId: investId,
                    isMatured: isMatured,
                    latestPaidDate: idLatestPaidDate,
                    paidTransactionId: latestInv?.paidTransactionId || "",
                    paidAccountNumber: latestInv?.paidAccountNumber || "",
                    recordId: latestInv?._id || latestInv?.id || ""
                });
            } else {
                unpaidCount += 1;
            }
        });

        if (paidIds.length > 0) {
            const netInvDue = Math.max(0, tInv - tPInv);
            const netRetDue = Math.max(0, tRet - tPRetActual); 
            const overallBalanceDue = netInvDue + netRetDue;
            
            finalData.push({
                investorName: group.investorName,
                investorId: group.investorId,
                totalPrincipal: tInv,
                totalReturns: tRet,
                totalPaidAmount: tPInv + tPRetVisible, 
                overallBalanceDue: overallBalanceDue, 
                paidIds: paidIds,
                unpaidCount: unpaidCount,
                latestPaidDate: latestPaidDate
            });
        }
    });

    return finalData.sort((a, b) => a.investorName.localeCompare(b.investorName));
};