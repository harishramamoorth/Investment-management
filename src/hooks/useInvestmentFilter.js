import { useMemo } from 'react';

// Make sure it says "export const" here!
export const useInvestmentFilter = (data, filters) => {
    const { searchTerm, activeTab, selectedInvestor } = filters;

    return useMemo(() => {
        return data.filter(item => {
            if (activeTab === 'all' && item.category === 'paid') return false; 
            if (activeTab !== 'all' && item.category !== activeTab) return false;
            if (selectedInvestor && item.investorName !== selectedInvestor) return false;
            
            if (searchTerm) {
                const term = searchTerm.toLowerCase();
                const amountToSearch = item.category === 'paid' ? item.actualPaidAmount : item.balanceDue;
                
                const matchesName = item.investorName.toLowerCase().includes(term);
                const matchesId = item.displayId.toLowerCase().includes(term);
                const matchesAmount = amountToSearch.toString().includes(term);

                if (!matchesName && !matchesId && !matchesAmount) {
                    return false;
                }
            }
            return true;
        });
    }, [data, searchTerm, activeTab, selectedInvestor]);
};