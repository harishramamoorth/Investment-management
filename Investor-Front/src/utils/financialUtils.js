import { differenceInDays, parseISO, isAfter, isBefore, isEqual, startOfDay } from 'date-fns';

// ========== Existing helpers ==========
export const parseNumber = (val) => {
    if (val === null || val === undefined || val === "") return 0;
    if (typeof val === 'number') return val;
    const cleanStr = String(val).replace(/[^0-9.-]+/g, ""); 
    return Number(cleanStr) || 0;
};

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

// ========== Fiscal Year Helpers ==========
export function getFiscalYear(date) {
  const month = date.getMonth();
  const year = date.getFullYear();
  return month >= 3 ? `${year}-${year + 1}` : `${year - 1}-${year}`;
}

export function getFiscalYearDates(fiscalYear) {
  const [startYear] = fiscalYear.split('-').map(Number);
  let start, end;
  if (fiscalYear === '2021-2022') {
    start = new Date(startYear, 0, 1);
    end = new Date(startYear + 1, 2, 31);
  } else {
    start = new Date(startYear, 3, 1);
    end = new Date(startYear + 1, 2, 31);
  }
  return { start: startOfDay(start), end: startOfDay(end) };
}

export function getDaysInFiscalYear(fiscalYear) {
  const { start, end } = getFiscalYearDates(fiscalYear);
  return differenceInDays(end, start) + 1;
}

export function getFiscalYearsForInvestment(investmentDate, maturityDate) {
  const fiscalYears = [];
  let currentFY = getFiscalYear(investmentDate);
  const endFY = getFiscalYear(maturityDate);
  while (currentFY <= endFY) {
    fiscalYears.push(currentFY);
    const [startYear] = currentFY.split('-').map(Number);
    currentFY = `${startYear + 1}-${startYear + 2}`;
  }
  return fiscalYears;
}

// ========== Core 6‑Step Calculation Helpers ==========
export function calculateDaysInFY(investmentDate, maturityDate, fyStart, fyEnd) {
  const invDate = startOfDay(investmentDate);
  const matDate = startOfDay(maturityDate);
  const fyStartDate = startOfDay(fyStart);
  const fyEndDate = startOfDay(fyEnd);

  let startDate = (isAfter(invDate, fyStartDate) || isEqual(invDate, fyStartDate)) ? invDate : fyStartDate;
  let endDate = isAfter(matDate, fyEndDate) ? fyEndDate : matDate;

  if (isBefore(matDate, fyStartDate) || isAfter(invDate, fyEndDate)) return 0;
  const days = differenceInDays(endDate, startDate) + 1;
  return Math.max(0, days);
}

export function calculatePrincipalPercentage(principal, totalPrincipal) {
  if (totalPrincipal === 0) return 0;
  return (principal / totalPrincipal) * 100;
}

export function calculateDurationPercentage(daysInvestment, daysInFY) {
  if (daysInFY === 0) return 0;
  return (daysInvestment / daysInFY) * 100;
}

export function calculateRawProfitShare(principalPercentage, durationPercentage) {
  return principalPercentage * durationPercentage;
}

export function calculateNormalizedProfitShare(rawProfitShare, totalRawProfitShare) {
  if (totalRawProfitShare === 0) return 0;
  return (rawProfitShare / totalRawProfitShare) * 100;
}

export function calculateReturns(companyProfit, normalizedProfitShare) {
  return (companyProfit * normalizedProfitShare) / 100;
}

export function calculateROI(totalReturns, totalPrincipal) {
  if (totalPrincipal === 0) return 0;
  return (totalReturns / totalPrincipal) * 100;
}

export function computeAutoReturnForInvestment(investment, allInvestmentsByFY, companyProfitsByFY) {
  let totalAuto = 0;
  const invDate = new Date(investment.agreementDate || investment.date);
  const matDate = new Date(investment.maturityDate);
  const fys = getFiscalYearsForInvestment(invDate, matDate);
  for (const fy of fys) {
    const companyProfit = companyProfitsByFY[fy];
    if (!companyProfit || companyProfit <= 0) continue;
    const allInvestmentsThisFY = allInvestmentsByFY[fy] || [];
    if (allInvestmentsThisFY.length === 0) continue;
    let totalPrincipalFY = 0;
    for (const inv of allInvestmentsThisFY) {
      totalPrincipalFY += inv.amount || 0;
    }
    if (totalPrincipalFY === 0) continue;
    const fyDates = getFiscalYearDates(fy);
    const daysInFY = getDaysInFiscalYear(fy);
    const daysActive = calculateDaysInFY(invDate, matDate, fyDates.start, fyDates.end);
    if (daysActive <= 0) continue;
    const principalPercentage = calculatePrincipalPercentage(investment.amount, totalPrincipalFY);
    const durationPercentage = calculateDurationPercentage(daysActive, daysInFY);
    const rawShare = calculateRawProfitShare(principalPercentage, durationPercentage);
    let totalRawShare = 0;
    for (const otherInv of allInvestmentsThisFY) {
      const otherInvDate = new Date(otherInv.agreementDate || otherInv.date);
      const otherMatDate = new Date(otherInv.maturityDate);
      const otherDaysActive = calculateDaysInFY(otherInvDate, otherMatDate, fyDates.start, fyDates.end);
      if (otherDaysActive <= 0) continue;
      const otherPrincipalPercentage = calculatePrincipalPercentage(otherInv.amount, totalPrincipalFY);
      const otherDurationPercentage = calculateDurationPercentage(otherDaysActive, daysInFY);
      totalRawShare += calculateRawProfitShare(otherPrincipalPercentage, otherDurationPercentage);
    }
    const normalizedShare = calculateNormalizedProfitShare(rawShare, totalRawShare);
    const yearlyReturn = calculateReturns(companyProfit, normalizedShare);
    totalAuto += yearlyReturn;
  }
  return totalAuto;
}

// ========== DATA PROCESSING FUNCTIONS (used in Dashboard, PaidInvestments, etc.) ==========
export function processInvestmentData(investments, sessionPaidIds = new Set()) {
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
}

export function processPaidHistory(investments) {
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
            if (showReturnsOnDashboard) idPaidRetVisible += pRet;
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
      const visibleAmount = idPaidInv + idPaidRetVisible;
      
      if (visibleAmount > 0) {
        const latestInv = invList
          .filter(record => checkBoolean(record.status))
          .reduce((latest, current) => {
            const latestDate = latest ? new Date(latest.paidInvestmentDate || latest.paidReturnsDate || 0) : new Date(0);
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
}