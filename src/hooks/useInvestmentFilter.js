import { useMemo } from 'react';

// Make sure it says "export const" here!
export const useInvestmentFilter = (data, filters) => {
    const { searchTerm, activeTab, selectedInvestor } = filters;
    const normalizedTab = String(activeTab || '').trim().toLowerCase();

    return useMemo(() => {
        return data.filter(item => {
            const itemCategory = String(item.category || '').trim().toLowerCase();
            if (normalizedTab === 'all' && itemCategory === 'paid') return false;
            if (normalizedTab !== 'all' && itemCategory !== normalizedTab) return false;
            
            if (selectedInvestor && item.investorName !== selectedInvestor) return false;

            if (searchTerm) {
                const term = searchTerm.toLowerCase();
                const amountToSearch = itemCategory === 'paid' ? item.actualPaidAmount : item.balanceDue;

                const matchesName = item.investorName.toLowerCase().includes(term);
                const matchesId = item.displayId.toLowerCase().includes(term);
                const matchesAmount = amountToSearch.toString().includes(term);

                if (!matchesName && !matchesId && !matchesAmount) {
                    return false;
                }
            }
            return true;
        });
    }, [data, searchTerm, normalizedTab, selectedInvestor]);
};