// import React, { useMemo } from 'react';
// import { Page, Text, View, Document, StyleSheet, Image, Font, Svg, Polygon } from '@react-pdf/renderer';

// // --- REGISTER FONTS ---
// Font.register({
//   family: 'Times-Roman',
//   src: 'https://fonts.gstatic.com/s/timesnewroman/v12/TimesNewRomanPSMT.ttf'
// });
// Font.register({
//   family: 'Times-Bold',
//   src: 'https://fonts.gstatic.com/s/timesnewroman/v12/TimesNewRomanPS-BoldMT.ttf'
// });
// Font.register({
//   family: 'Helvetica-Bold',
//   src: 'https://fonts.gstatic.com/s/helveticaneue/v70/1Ptsg8zYS_SKggPNyC0IT4ttDfA.ttf'
// });

// // --- BRAND COLORS ---
// const BRAND_RED = '#E53935';
// const INACTIVE_GRAY = '#4b5563';
// const LIGHT_GRAY = '#f3f4f6';
// const TEXT_BLACK = '#000000';

// const styles = StyleSheet.create({
//   page: {
//     paddingTop: 95, 
//     paddingBottom: 50,
//     paddingHorizontal: 35,
//     fontFamily: 'Times-Roman',
//     fontSize: 10,
//     lineHeight: 1.2,
//     color: TEXT_BLACK,
//     position: 'relative',
//   },

//   // --- HEADER SECTION (FIXED) ---
//   headerContainer: { position: 'absolute', top: 15, left: 0, right: 0, height: 60 },
//   headerGraphics: { position: 'absolute', top: 0, left: 0, right: 0, height: 60, zIndex: -1 },
//   headerContent: { flexDirection: 'row', height: 70, width: '100%', alignItems: 'center' },
//   headerLeft: { width: 300, height: '100%', justifyContent: 'center', paddingLeft: 20 },
//   logoWhiteBox: {
//     backgroundColor: '#FFFFFF', width: 150, height: 50, borderRadius: 6,
//     justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: BRAND_RED, 
//   },
//   logoImage: { width: 130, height: 'auto', objectFit: 'contain' },
//   headerRight: { flex: 1, height: '100%', justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 135 },
//   addressLine: { fontFamily: 'Helvetica-Bold', fontSize: 9, color: TEXT_BLACK, textAlign: 'left', textTransform: 'uppercase' },

//   // --- FOOTER SECTION (FIXED) ---
//   footer: {
//     position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
//     backgroundColor: BRAND_RED, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20,
//   },
//   footerText: { color: '#FFF', fontSize: 8, fontFamily: 'Helvetica-Bold' },

//   // --- BODY STYLES ---
//   watermark: {
//     position: 'absolute', top: 350, left: 0, right: 0, width: '100%', textAlign: 'center',
//     opacity: 0.12, transform: 'rotate(-45deg)', zIndex: -1, 
//   },
//   watermarkText: { fontSize: 45, fontFamily: 'Helvetica-Bold', color: 'gray', marginVertical: 5 },

//   title: { fontSize: 14, fontFamily: 'Times-Bold', textAlign: 'center', textDecoration: 'underline', textTransform: 'uppercase', marginTop: 0, marginBottom: 10 },
//   sectionTitle: { fontSize: 11, fontFamily: 'Helvetica-Bold', marginTop: 12, marginBottom: 6, textTransform: 'uppercase', color: BRAND_RED },
//   text: { marginBottom: 6, textAlign: 'justify', fontSize: 10 },
//   bold: { fontFamily: 'Times-Bold' },
  
//   // Compact Tables
//   table: { display: 'table', width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: BRAND_RED, marginBottom: 10 },
//   tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: BRAND_RED, minHeight: 20, alignItems: 'center' },
//   tableRowLast: { flexDirection: 'row', minHeight: 20, alignItems: 'center' },
//   colLabel: { width: '25%', borderRightWidth: 1, borderRightColor: BRAND_RED, padding: 4, backgroundColor: LIGHT_GRAY },
//   // Default colValue for single column rows (overridden in 2-column layout)
//   colValue: { width: '75%', padding: 4 }, 
//   labelText: { fontSize: 8, fontFamily: 'Helvetica-Bold' },
//   valueText: { fontSize: 9, fontFamily: 'Times-Roman' },

//   // Schedule Table
//   scheduleTable: { width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: BRAND_RED, marginBottom: 10 },
//   scheduleHeader: { flexDirection: 'row', backgroundColor: BRAND_RED, borderBottomWidth: 1, borderBottomColor: BRAND_RED, minHeight: 20, alignItems: 'center' },
//   scheduleRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#E53935', minHeight: 20, alignItems: 'center' },
//   scheduleFooter: { flexDirection: 'row', backgroundColor: LIGHT_GRAY, borderTopWidth: 1, borderTopColor: BRAND_RED, minHeight: 20, alignItems: 'center' },
  
//   // Schedule Columns
//   schColId: { width: '18%', padding: 4, borderRightWidth: 1, borderRightColor: '#E53935' }, 
//   schColTxn: { width: '22%', padding: 4, borderRightWidth: 1, borderRightColor: '#E53935' }, 
//   schColDate: { width: '15%', padding: 4, borderRightWidth: 1, borderRightColor: '#E53935' },
//   schColMat: { width: '15%', padding: 4, borderRightWidth: 1, borderRightColor: '#E53935' },
//   schColAmt: { width: '30%', padding: 4, textAlign: 'right' },
  
//   schHeaderText: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#FFF' },
//   schText: { fontSize: 9, fontFamily: 'Times-Roman' },
//   schTextBold: { fontSize: 9, fontFamily: 'Times-Bold' },

//   // List
//   listContainer: { marginTop: 4, marginBottom: 10 },
//   listItem: { flexDirection: 'row', marginBottom: 4 },
//   bullet: { width: 15, fontSize: 12, marginLeft: 5 },
//   listContent: { flex: 1, textAlign: 'justify', fontSize: 10 },
// });

// // --- HELPERS ---
// const formatCurrency = (amount) => `Rs.${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0 }).format(amount || 0)}`;
// const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";
// const getStatus = (item) => {
//     if (!item.maturityDate) return "Active";
//     return new Date(item.maturityDate) < new Date() ? "Inactive" : "Active";
// };

// // --- COMPONENT ---
// const ConsolidatedAgreementDocument = ({ investor, investments }) => {
  
//   const consolidatedData = useMemo(() => {
//     const list = Array.isArray(investments) ? investments : [investments];
    
//     // Sort
//     const uniqueList = list.filter((item, index, self) => 
//       index === self.findIndex((t) => (t.investId === item.investId))
//     ).sort((a,b) => new Date(a.date) - new Date(b.date)); 

//     if (uniqueList.length === 0) return null;

//     // Identify Parents
//     const parentIds = new Set();
//     uniqueList.forEach(item => {
//         if ((item.reinvested === true || item.reinvested === "true") && item.investId.includes('.')) {
//             parentIds.add(item.investId.split('.')[0]);
//         }
//     });

//     const activeList = uniqueList.filter(item => getStatus(item) === "Active");
//     const inactiveList = uniqueList.filter(item => getStatus(item) === "Inactive");

//     // Total Calculation (Active)
//     const totalActiveAmount = activeList.reduce((sum, item) => {
//         const isReinvested = item.reinvested === true || item.reinvested === "true";
//         return isReinvested ? sum : sum + Number(item.amount || 0);
//     }, 0);

//     // Total Calculation (Inactive)
//     const totalInactiveAmount = inactiveList.reduce((sum, item) => {
//         const isReinvested = item.reinvested === true || item.reinvested === "true";
//         return isReinvested ? sum : sum + Number(item.amount || 0);
//     }, 0);

//     const grandTotal = totalActiveAmount + totalInactiveAmount;
//     const primaryRef = uniqueList[uniqueList.length - 1]; 

//     return {
//         activeList,
//         inactiveList,
//         grandTotal,
//         parentIds,
//         agreementDate: primaryRef.agreementDate
//     };
//   }, [investments]);

//   if (!consolidatedData) return <Document><Page><Text>No Data</Text></Page></Document>;

//   const { activeList, inactiveList, grandTotal, parentIds, agreementDate } = consolidatedData;

//   const RenderInvestmentTable = ({ data, title, isInactive = false }) => (
//     <View wrap={false}>
//        <Text style={[styles.sectionTitle, { color: isInactive ? INACTIVE_GRAY : BRAND_RED }]}>
//          {title}
//        </Text>
//        <View style={styles.scheduleTable}>
//          <View style={[styles.scheduleHeader, { backgroundColor: isInactive ? INACTIVE_GRAY : BRAND_RED }]}>
//            <View style={styles.schColId}><Text style={styles.schHeaderText}>Inv ID</Text></View>
//            <View style={styles.schColTxn}><Text style={styles.schHeaderText}>Txn Ref</Text></View>
//            <View style={styles.schColDate}><Text style={styles.schHeaderText}>Agr. Date</Text></View>
//            <View style={styles.schColMat}><Text style={styles.schHeaderText}>Mat. Date</Text></View>
//            <View style={styles.schColAmt}><Text style={styles.schHeaderText}>Amount (Rs.)</Text></View>
//          </View>

//          {data.map((item, i) => {
//              const isReinvested = item.reinvested === true || item.reinvested === "true";
//              const isParent = parentIds.has(item.investId);
             
//              let parentIdStr = null;
//              if (isReinvested && item.investId.includes('.')) {
//                  parentIdStr = item.investId.split('.')[0];
//              }

//              return (
//               <View key={i} style={styles.scheduleRow}>
//                 <View style={styles.schColId}>
//                     <Text style={styles.schTextBold}>{item.investId}</Text>
//                     {isReinvested && parentIdStr && (
//                         <View style={{marginTop: 3}}>
//                             <Text style={{fontSize: 7, fontFamily: 'Helvetica-Bold', color: '#444'}}>Reinvested ID:</Text>
//                             <Text style={{fontSize: 7, color: '#444', marginTop: 1}}>{parentIdStr}</Text>
//                         </View>
//                     )}
//                 </View>
//                 <View style={styles.schColTxn}>
//         <Text style={[
//             styles.schText, 
//             // Shrink font size if the transaction ID is very long (like UTR numbers)
//             { fontSize: item.transactionId && item.transactionId.length > 12 ? 7 : 9 }
//         ]}>
//             {item.transactionId || "N/A"}
//         </Text>
//     </View>
//                 <View style={styles.schColDate}><Text style={styles.schText}>{formatDate(item.agreementDate)}</Text></View>
//                 <View style={styles.schColMat}><Text style={styles.schText}>{formatDate(item.maturityDate)}</Text></View>
//                 <View style={styles.schColAmt}>
//                     <Text style={styles.schText}>{formatCurrency(item.amount)}</Text>
//                     {isParent && (
//                         <Text style={{fontSize: 7, color: '#666', fontStyle:'italic', marginTop: 2}}>(Dormant Amount)</Text>
//                     )}
//                 </View>
//               </View>
//              )
//          })}
//        </View>
//     </View>
//   );
 

//   return (
//     <Document>
//       <Page size="A4" style={styles.page}>
        
//         {/* === HEADER === */}
//         <View style={styles.headerContainer} fixed>
//           <View style={styles.headerGraphics}>
//            <Svg width="600" height="60" viewBox="0 0 600 60">
//                                <Polygon points="0,0 280,0 230,60 0,60" fill={BRAND_RED} />
//                                <Polygon points="295,0 310,0 260,60 245,60" fill={BRAND_RED} />
//                                <Polygon points="325,0 340,0 290,60 275,60" fill={BRAND_RED} />
//                                <Polygon points="355,0 370,0 320,60 305,60" fill={BRAND_RED} />
//                                <Polygon points="385,0 400,0 350,60 335,60" fill={BRAND_RED} />
//                                <Polygon points="415,0 430,0 380,60 365,60" fill={BRAND_RED} />
//                            </Svg>
//           </View>
//           <View style={styles.headerContent}>
//             <View style={styles.headerLeft}>
//                <View style={styles.logoWhiteBox}>
//                   <Image src="/logo2.jpeg" style={styles.logoImage} />
//                </View>
//             </View>
//             <View style={styles.headerRight}>
//                <Text style={styles.addressLine}>34-23, AAK STREET</Text>
//                <Text style={styles.addressLine}>EAST GATE, THANJAVUR-613001</Text>
//                <Text style={styles.addressLine}>TAMILNADU, INDIA</Text>
//             </View>
//           </View>
//         </View>

//         {/* === WATERMARK === */}
//         <View style={styles.watermark} fixed>
//           <Text style={styles.watermarkText}>COMPUTER GENERATED</Text>
//         </View>
        
//         {/* === BODY CONTENT === */}
//         <Text style={styles.title}>CONSOLIDATED INVESTMENT AGREEMENT</Text>

//         <Text style={styles.text}>
//           This Agreement executed on <Text style={styles.bold}>{formatDate(agreementDate)}</Text> at Thanjavur by MRG Engineering and with the below listed parties:
//         </Text>

//         {/* I. INVESTOR DETAILS (2 Rows, 4 Columns) */}
//         <Text style={styles.sectionTitle}>I. Investor Details</Text>
//         <View style={styles.table}>
          
//           {/* Row 1: Name & S/o */}
//           <View style={styles.tableRow}>
//             {/* Column 1: Name Label */}
//             <View style={styles.colLabel}><Text style={styles.labelText}>INVESTOR Name</Text></View>
//             {/* Column 2: Name Value */}
//             <View style={{...styles.colValue, width: '25%', borderRightWidth: 1, borderRightColor: BRAND_RED}}>
//                 <Text style={styles.valueText}>{investor.name}</Text>
//             </View>
//             {/* Column 3: S/o Label */}
//             <View style={styles.colLabel}><Text style={styles.labelText}>S/o </Text></View>
//             {/* Column 4: S/o Value */}
//             <View style={{...styles.colValue, width: '25%', borderRightWidth: 0}}>
//                 <Text style={styles.valueText}>{investor.fatherName || investor.spouseName || "N/A"}</Text>
//             </View>
//           </View>
          
//           {/* Row 2: Aadhaar & Address */}
//           <View style={styles.tableRowLast}>
//             {/* Column 1: Aadhaar Label */}
//             <View style={styles.colLabel}><Text style={styles.labelText}>Aadhaar No</Text></View>
//             {/* Column 2: Aadhaar Value */}
//             <View style={{...styles.colValue, width: '25%', borderRightWidth: 1, borderRightColor: BRAND_RED}}>
//                 <Text style={styles.valueText}>{investor.aadhaarNo || "N/A"}</Text>
//             </View>
//             {/* Column 3: Address Label */}
//             <View style={styles.colLabel}><Text style={styles.labelText}>Address</Text></View>
//             {/* Column 4: Address Value */}
//             <View style={{...styles.colValue, width: '25%', borderRightWidth: 0}}>
//                 <Text style={styles.valueText}>{investor.address || "N/A"}</Text>
//             </View>
//           </View>
//         </View>

//         {/* II. SCHEDULE OF INVESTMENTS */}
//         {activeList.length > 0 && <RenderInvestmentTable data={activeList} title="II. Active Schedule of Investments" />}
//         {inactiveList.length > 0 && <RenderInvestmentTable data={inactiveList} title="III. Matured / Inactive Investments" isInactive={true} />}

//         {/* GRAND TOTAL BOX */}
//         <View wrap={false} style={{ marginBottom: 10 }}>
//              <View style={{
//                  borderWidth: 1, 
//                  borderColor: BRAND_RED, 
//                  flexDirection: 'row', 
//                  backgroundColor: LIGHT_GRAY,
//                  minHeight: 25,
//                  alignItems: 'center'
//              }}>
//                  <View style={{ flex: 1, padding: 5, alignItems: 'flex-end', paddingRight: 10 }}>
//                      <Text style={[styles.schTextBold, { fontSize: 10 }]}>Total Initial Investment (Active + Inactive):</Text>
//                  </View>
//                  <View style={{ width: '30%', padding: 5, alignItems: 'flex-end', borderLeftWidth: 1, borderLeftColor: '#E53935' }}>
//                      <Text style={[styles.schTextBold, { fontSize: 10, color: BRAND_RED }]}>{formatCurrency(grandTotal)}</Text>
//                  </View>
//              </View>
//         </View>

//         {/* TERMS */}
//         <View wrap={false}>
//           <Text style={styles.sectionTitle}>
//              {inactiveList.length > 0 ? "IV. Terms & Conditions" : "III. Terms & Conditions"}
//           </Text>
//           <Text style={styles.text}>
//             The INVESTOR understands the laws of investment and agrees to the following terms regarding the investments listed in the schedule above:
//           </Text>
//           <View style={styles.listContainer}>
//             <View style={styles.listItem}>
//               <Text style={styles.bullet}>•</Text>
//               <Text style={styles.listContent}>
//                 The INVESTOR will be paid Profit/Loss on the invested amounts either by cheque or cash upon completion of the respective lock-in periods listed in the Schedule of Investments.
//               </Text>
//             </View>
//             <View style={styles.listItem}>
//               <Text style={styles.bullet}>•</Text>
//               <Text style={styles.listContent}>
//                 The INVESTOR agrees to the lock-in period for each investment ID as specified by the <Text style={styles.bold}>Maturity Date</Text> in the schedule above.
//               </Text>
//             </View>
//             <View style={styles.listItem}>
//               <Text style={styles.bullet}>•</Text>
//               <Text style={styles.listContent}>
//                 The INVESTOR agrees to keep track of the developments of the Company or the policy during the course of the agreement via checking our newsletters.
//               </Text>
//             </View>
//             <View style={styles.listItem}>
//               <Text style={styles.bullet}>•</Text>
//               <Text style={styles.listContent}>
//                 The INVESTOR is aware that we strictly follow Islamic Shariah rulings in our business and we will not indulge anything against Islamic Shariah compliance.
//               </Text>
//             </View>
//           </View>

//           <Text style={[styles.text, { marginTop: 5 }]}>
//             This consolidated agreement validates all investment IDs listed in the Schedule above and shall remain in effect until the respective maturity dates associated with each investment.
//           </Text>
//         </View>

//         {/* === FOOTER === */}
//         <View style={styles.footer} fixed>
//           <View style={{flexDirection:'row', alignItems:'center'}}>
//              <Text style={styles.footerText}>+91 63814 86157</Text>
//           </View>
//           <View style={{flexDirection:'row', alignItems:'center'}}>
//              <Text style={styles.footerText}>md@mrgengg.com</Text>
//           </View>
//           <View style={{flexDirection:'row', alignItems:'center'}}>
//              <Text style={styles.footerText}>GST NO: 33GHYPM0523F1Z8</Text>
//           </View>
//         </View>

//       </Page>
//     </Document>
//   );
// };

// export default ConsolidatedAgreementDocument;
import React, { useMemo } from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font, Svg, Polygon } from '@react-pdf/renderer';

// --- REGISTER FONTS ---
Font.register({
  family: 'Times-Roman',
  src: 'https://fonts.gstatic.com/s/timesnewroman/v12/TimesNewRomanPSMT.ttf'
});
Font.register({
  family: 'Times-Bold',
  src: 'https://fonts.gstatic.com/s/timesnewroman/v12/TimesNewRomanPS-BoldMT.ttf'
});
Font.register({
  family: 'Helvetica-Bold',
  src: 'https://fonts.gstatic.com/s/helveticaneue/v70/1Ptsg8zYS_SKggPNyC0IT4ttDfA.ttf'
});

// --- CONSTANTS ---
const INACTIVE_GRAY = '#4b5563';
const LIGHT_GRAY = '#f3f4f6';
const TEXT_BLACK = '#000000';

// --- HELPERS ---
const formatCurrency = (amount) => `Rs.${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0 }).format(amount || 0)}`;
const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-";
const getStatus = (item) => {
    if (!item.maturityDate) return "Active";
    return new Date(item.maturityDate) < new Date() ? "Inactive" : "Active";
};

// --- COMPONENT ---
const ConsolidatedAgreementDocument = ({ investor, investments }) => {
  
  const consolidatedData = useMemo(() => {
    const list = Array.isArray(investments) ? investments : [investments];
    
    // Sort
    const uniqueList = list.filter((item, index, self) => 
      index === self.findIndex((t) => (t.investId === item.investId))
    ).sort((a,b) => new Date(a.date) - new Date(b.date)); 

    if (uniqueList.length === 0) return null;

    // Identify Parents
    const parentIds = new Set();
    uniqueList.forEach(item => {
        if ((item.reinvested === true || item.reinvested === "true") && item.investId.includes('.')) {
            parentIds.add(item.investId.split('.')[0]);
        }
    });

    const activeList = uniqueList.filter(item => getStatus(item) === "Active");
    const inactiveList = uniqueList.filter(item => getStatus(item) === "Inactive");

    // Total Calculation (Active)
    const totalActiveAmount = activeList.reduce((sum, item) => {
        const isReinvested = item.reinvested === true || item.reinvested === "true";
        return isReinvested ? sum : sum + Number(item.amount || 0);
    }, 0);

    // Total Calculation (Inactive)
    const totalInactiveAmount = inactiveList.reduce((sum, item) => {
        const isReinvested = item.reinvested === true || item.reinvested === "true";
        return isReinvested ? sum : sum + Number(item.amount || 0);
    }, 0);

    const grandTotal = totalActiveAmount + totalInactiveAmount;
    const primaryRef = uniqueList[uniqueList.length - 1]; 

    return {
        activeList,
        inactiveList,
        grandTotal,
        parentIds,
        agreementDate: primaryRef.agreementDate
    };
  }, [investments]);

  // --- THEME LOGIC ---
  const isNewTheme = useMemo(() => {
    if (!consolidatedData?.agreementDate) return false;
    // Condition: January 1, 2026 onwards uses the new Red Theme
    const dateObj = new Date(consolidatedData.agreementDate);
    return dateObj >= new Date('2026-01-01T00:00:00');
  }, [consolidatedData?.agreementDate]);

  const theme = useMemo(() => {
    return isNewTheme ? {
      brandColor: '#E53935',
      logo: '/logo2.jpeg',
      tableBorder: '#E53935',
      schColBorder: '#E53935',
      schRowBorder: '#E53935'
    } : {
      brandColor: '#166534',
      logo: '/icons/logo3.png',
      tableBorder: '#000000',
      schColBorder: '#ccc',
      schRowBorder: '#e5e7eb'
    };
  }, [isNewTheme]);

  // --- DYNAMIC STYLES ---
  const styles = useMemo(() => StyleSheet.create({
    page: {
      paddingTop: 95, 
      paddingBottom: 50,
      paddingHorizontal: 35,
      fontFamily: 'Times-Roman',
      fontSize: 10,
      lineHeight: 1.2,
      color: TEXT_BLACK,
      position: 'relative',
    },
    // HEADER SECTION
    headerContainer: { position: 'absolute', top: 15, left: 0, right: 0, height: 60 },
    headerGraphics: { position: 'absolute', top: 0, left: 0, right: 0, height: 60, zIndex: -1 },
    headerContent: { flexDirection: 'row', height: 70, width: '100%', alignItems: 'center' },
    headerLeft: { width: 300, height: '100%', justifyContent: 'center', paddingLeft: 20 },
    logoWhiteBox: {
      backgroundColor: '#FFFFFF', width: 150, height: 50, borderRadius: 6,
      justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: theme.tableBorder, 
    },
    logoImage: { width: 130, height: 'auto', objectFit: 'contain' },
    headerRight: { flex: 1, height: '100%', justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 135 },
    addressLine: { fontFamily: 'Helvetica-Bold', fontSize: 9, color: TEXT_BLACK, textAlign: 'left', textTransform: 'uppercase' },
    
    // FOOTER SECTION
    footer: {
      position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
      backgroundColor: theme.brandColor, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20,
    },
    footerText: { color: '#FFF', fontSize: 8, fontFamily: 'Helvetica-Bold' },
    
    // BODY STYLES
    watermark: {
      position: 'absolute', top: 350, left: 0, right: 0, width: '100%', textAlign: 'center',
      opacity: 0.12, transform: 'rotate(-45deg)', zIndex: -1, 
    },
    watermarkText: { fontSize: 45, fontFamily: 'Helvetica-Bold', color: 'gray', marginVertical: 5 },
    title: { fontSize: 14, fontFamily: 'Times-Bold', textAlign: 'center', textDecoration: 'underline', textTransform: 'uppercase', marginTop: 0, marginBottom: 10 },
    sectionTitle: { fontSize: 11, fontFamily: 'Helvetica-Bold', marginTop: 12, marginBottom: 6, textTransform: 'uppercase', color: theme.brandColor },
    text: { marginBottom: 6, textAlign: 'justify', fontSize: 10 },
    bold: { fontFamily: 'Times-Bold' },
    
    // Compact Tables
    table: { display: 'table', width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: theme.tableBorder, marginBottom: 10 },
    tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: theme.tableBorder, minHeight: 20, alignItems: 'center' },
    tableRowLast: { flexDirection: 'row', minHeight: 20, alignItems: 'center' },
    colLabel: { width: '25%', borderRightWidth: 1, borderRightColor: theme.tableBorder, padding: 4, backgroundColor: LIGHT_GRAY },
    colValue: { width: '75%', padding: 4 }, 
    labelText: { fontSize: 8, fontFamily: 'Helvetica-Bold' },
    valueText: { fontSize: 9, fontFamily: 'Times-Roman' },
    
    // Schedule Table
    scheduleTable: { width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: theme.tableBorder, marginBottom: 10 },
    scheduleHeader: { flexDirection: 'row', backgroundColor: theme.brandColor, borderBottomWidth: 1, borderBottomColor: theme.tableBorder, minHeight: 20, alignItems: 'center' },
    scheduleRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: theme.schRowBorder, minHeight: 20, alignItems: 'center' },
    
    // Schedule Columns
    schColId: { width: '18%', padding: 4, borderRightWidth: 1, borderRightColor: theme.schColBorder }, 
    schColTxn: { width: '22%', padding: 4, borderRightWidth: 1, borderRightColor: theme.schColBorder }, 
    schColDate: { width: '15%', padding: 4, borderRightWidth: 1, borderRightColor: theme.schColBorder },
    schColMat: { width: '15%', padding: 4, borderRightWidth: 1, borderRightColor: theme.schColBorder },
    schColAmt: { width: '30%', padding: 4, textAlign: 'right' },
    schHeaderText: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#FFF' },
    schText: { fontSize: 9, fontFamily: 'Times-Roman' },
    schTextBold: { fontSize: 9, fontFamily: 'Times-Bold' },
    
    // List
    listContainer: { marginTop: 4, marginBottom: 10 },
    listItem: { flexDirection: 'row', marginBottom: 4 },
    bullet: { width: 15, fontSize: 12, marginLeft: 5 },
    listContent: { flex: 1, textAlign: 'justify', fontSize: 10 },
  }), [theme]);

  if (!consolidatedData) return <Document><Page><Text>No Data</Text></Page></Document>;

  const { activeList, inactiveList, grandTotal, parentIds, agreementDate } = consolidatedData;

  const RenderInvestmentTable = ({ data, title, isInactive = false }) => (
    <View wrap={false}>
       <Text style={[styles.sectionTitle, { color: isInactive ? INACTIVE_GRAY : theme.brandColor }]}>
         {title}
       </Text>
       <View style={styles.scheduleTable}>
         <View style={[styles.scheduleHeader, { backgroundColor: isInactive ? INACTIVE_GRAY : theme.brandColor }]}>
           <View style={styles.schColId}><Text style={styles.schHeaderText}>Inv ID</Text></View>
           <View style={styles.schColTxn}><Text style={styles.schHeaderText}>Txn Ref</Text></View>
           <View style={styles.schColDate}><Text style={styles.schHeaderText}>Agr. Date</Text></View>
           <View style={styles.schColMat}><Text style={styles.schHeaderText}>Mat. Date</Text></View>
           <View style={styles.schColAmt}><Text style={styles.schHeaderText}>Amount (Rs.)</Text></View>
         </View>

         {data.map((item, i) => {
             const isReinvested = item.reinvested === true || item.reinvested === "true";
             const isParent = parentIds.has(item.investId);
             
             let parentIdStr = null;
             if (isReinvested && item.investId.includes('.')) {
                 parentIdStr = item.investId.split('.')[0];
             }

             return (
              <View key={i} style={styles.scheduleRow}>
                <View style={styles.schColId}>
                    <Text style={styles.schTextBold}>{item.investId}</Text>
                    {isReinvested && parentIdStr && (
                        <View style={{marginTop: 3}}>
                            <Text style={{fontSize: 7, fontFamily: 'Helvetica-Bold', color: '#444'}}>Reinvested ID:</Text>
                            <Text style={{fontSize: 7, color: '#444', marginTop: 1}}>{parentIdStr}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.schColTxn}>
        <Text style={[
            styles.schText, 
            { fontSize: item.transactionId && item.transactionId.length > 12 ? 7 : 9 }
        ]}>
            {item.transactionId || "N/A"}
        </Text>
    </View>
                <View style={styles.schColDate}><Text style={styles.schText}>{formatDate(item.agreementDate)}</Text></View>
                <View style={styles.schColMat}><Text style={styles.schText}>{formatDate(item.maturityDate)}</Text></View>
                <View style={styles.schColAmt}>
                    <Text style={styles.schText}>{formatCurrency(item.amount)}</Text>
                    {isParent && (
                        <Text style={{fontSize: 7, color: '#666', fontStyle:'italic', marginTop: 2}}>(Dormant Amount)</Text>
                    )}
                </View>
              </View>
             )
         })}
       </View>
    </View>
  );
 
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* === HEADER === */}
        <View style={styles.headerContainer} fixed>
          <View style={styles.headerGraphics}>
           <Svg width="600" height="60" viewBox="0 0 600 60">
               <Polygon points="0,0 280,0 230,60 0,60" fill={theme.brandColor} />
               <Polygon points="295,0 310,0 260,60 245,60" fill={theme.brandColor} />
               <Polygon points="325,0 340,0 290,60 275,60" fill={theme.brandColor} />
               <Polygon points="355,0 370,0 320,60 305,60" fill={theme.brandColor} />
               <Polygon points="385,0 400,0 350,60 335,60" fill={theme.brandColor} />
               <Polygon points="415,0 430,0 380,60 365,60" fill={theme.brandColor} />
           </Svg>
          </View>
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
               <View style={styles.logoWhiteBox}>
                  <Image src={theme.logo} style={styles.logoImage} />
               </View>
            </View>
            <View style={styles.headerRight}>
               <Text style={styles.addressLine}>34-23, AAK STREET</Text>
               <Text style={styles.addressLine}>EAST GATE, THANJAVUR-613001</Text>
               <Text style={styles.addressLine}>TAMILNADU, INDIA</Text>
            </View>
          </View>
        </View>

        {/* === WATERMARK === */}
        <View style={styles.watermark} fixed>
          <Text style={styles.watermarkText}>COMPUTER GENERATED</Text>
        </View>
        
        {/* === BODY CONTENT === */}
        <Text style={styles.title}>CONSOLIDATED INVESTMENT AGREEMENT</Text>

        <Text style={styles.text}>
          This Agreement executed on <Text style={styles.bold}>{formatDate(agreementDate)}</Text> at Thanjavur by MRG Engineering and with the below listed parties:
        </Text>

        {/* I. INVESTOR DETAILS (2 Rows, 4 Columns) */}
        <Text style={styles.sectionTitle}>I. Investor Details</Text>
        <View style={styles.table}>
          
          {/* Row 1: Name & S/o */}
          <View style={styles.tableRow}>
            {/* Column 1: Name Label */}
            <View style={styles.colLabel}><Text style={styles.labelText}>INVESTOR Name</Text></View>
            {/* Column 2: Name Value */}
            <View style={{...styles.colValue, width: '25%', borderRightWidth: 1, borderRightColor: theme.tableBorder}}>
                <Text style={styles.valueText}>{investor.name}</Text>
            </View>
            {/* Column 3: S/o Label */}
            <View style={styles.colLabel}><Text style={styles.labelText}>S/o </Text></View>
            {/* Column 4: S/o Value */}
            <View style={{...styles.colValue, width: '25%', borderRightWidth: 0}}>
                <Text style={styles.valueText}>{investor.fatherName || investor.spouseName || "N/A"}</Text>
            </View>
          </View>
          
          {/* Row 2: Aadhaar & Address */}
          <View style={styles.tableRowLast}>
            {/* Column 1: Aadhaar Label */}
            <View style={styles.colLabel}><Text style={styles.labelText}>Aadhaar No</Text></View>
            {/* Column 2: Aadhaar Value */}
            <View style={{...styles.colValue, width: '25%', borderRightWidth: 1, borderRightColor: theme.tableBorder}}>
                <Text style={styles.valueText}>{investor.aadhaarNo ? "[Aadhaar Redacted]" : "N/A"}</Text>
            </View>
            {/* Column 3: Address Label */}
            <View style={styles.colLabel}><Text style={styles.labelText}>Address</Text></View>
            {/* Column 4: Address Value */}
            <View style={{...styles.colValue, width: '25%', borderRightWidth: 0}}>
                <Text style={styles.valueText}>{investor.address || "N/A"}</Text>
            </View>
          </View>
        </View>

        {/* II. SCHEDULE OF INVESTMENTS */}
        {activeList.length > 0 && <RenderInvestmentTable data={activeList} title="II. Active Schedule of Investments" />}
        {inactiveList.length > 0 && <RenderInvestmentTable data={inactiveList} title="III. Matured / Inactive Investments" isInactive={true} />}

        {/* GRAND TOTAL BOX */}
        <View wrap={false} style={{ marginBottom: 10 }}>
             <View style={{
                 borderWidth: 1, 
                 borderColor: theme.tableBorder, 
                 flexDirection: 'row', 
                 backgroundColor: LIGHT_GRAY,
                 minHeight: 25,
                 alignItems: 'center'
             }}>
                 <View style={{ flex: 1, padding: 5, alignItems: 'flex-end', paddingRight: 10 }}>
                     <Text style={[styles.schTextBold, { fontSize: 10 }]}>Total Initial Investment (Active + Inactive):</Text>
                 </View>
                 <View style={{ width: '30%', padding: 5, alignItems: 'flex-end', borderLeftWidth: 1, borderLeftColor: theme.tableBorder }}>
                     <Text style={[styles.schTextBold, { fontSize: 10, color: theme.brandColor }]}>{formatCurrency(grandTotal)}</Text>
                 </View>
             </View>
        </View>

        {/* TERMS */}
        <View wrap={false}>
          <Text style={styles.sectionTitle}>
             {inactiveList.length > 0 ? "IV. Terms & Conditions" : "III. Terms & Conditions"}
          </Text>
          <Text style={styles.text}>
            The INVESTOR understands the laws of investment and agrees to the following terms regarding the investments listed in the schedule above:
          </Text>
          <View style={styles.listContainer}>
            <View style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listContent}>
                The INVESTOR will be paid Profit/Loss on the invested amounts either by cheque or cash upon completion of the respective lock-in periods listed in the Schedule of Investments.
              </Text>
            </View>
            <View style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listContent}>
                The INVESTOR agrees to the lock-in period for each investment ID as specified by the <Text style={styles.bold}>Maturity Date</Text> in the schedule above.
              </Text>
            </View>
            <View style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listContent}>
                The INVESTOR agrees to keep track of the developments of the Company or the policy during the course of the agreement via checking our newsletters.
              </Text>
            </View>
            <View style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listContent}>
                The INVESTOR is aware that we strictly follow Islamic Shariah rulings in our business and we will not indulge anything against Islamic Shariah compliance.
              </Text>
            </View>
          </View>

          <Text style={[styles.text, { marginTop: 5 }]}>
            This consolidated agreement validates all investment IDs listed in the Schedule above and shall remain in effect until the respective maturity dates associated with each investment.
          </Text>
        </View>

        {/* === FOOTER === */}
        <View style={styles.footer} fixed>
          <View style={{flexDirection:'row', alignItems:'center'}}>
             <Text style={styles.footerText}>+91 63814 86157</Text>
          </View>
          <View style={{flexDirection:'row', alignItems:'center'}}>
             <Text style={styles.footerText}>md@mrgengg.com</Text>
          </View>
          <View style={{flexDirection:'row', alignItems:'center'}}>
             <Text style={styles.footerText}>GST NO: 33GHYPM0523F1Z8</Text>
          </View>
        </View>

      </Page>
    </Document>
  );
};

export default ConsolidatedAgreementDocument;