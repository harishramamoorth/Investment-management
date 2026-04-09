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
// const TEXT_BLACK = '#000000';

// const styles = StyleSheet.create({
//   page: {
//     paddingTop: 20,
//     paddingBottom: 35,
//     fontFamily: 'Times-Roman',
//     fontSize: 10.2,
//     lineHeight: 1.15,
//     color: TEXT_BLACK,
//     position: 'relative',
//   },
//   headerContainer: {
//     height: 60,
//     width: '100%',
//     marginBottom: 20,
//     position: 'relative',
//   },
//   headerGraphics: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     height: 60,
//     zIndex: -1,
//   },
//   headerContent: {
//     flexDirection: 'row',
//     height: 60,
//     width: '100%',
//     alignItems: 'center',
//   },
//   headerLeft: {
//     width: 300, 
//     height: '80%',
//     justifyContent: 'center',
//     paddingLeft: 20,
//   },
//   logoWhiteBox: {
//     backgroundColor: '#FFFFFF',
//     width: 150,
//     height: 50,
//     borderRadius: 6,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,      
//     borderColor: BRAND_RED, 
//   },
//   logoImage: {
//     width: 130,
//     height: 'auto',
//     objectFit: 'contain',
//   },
//   headerRight: {
//     flex: 1,
//     height: '100%',
//     justifyContent: 'center', 
//     alignItems: 'flex-start', 
//     paddingLeft: 135,          
//   },
//    addressLine: { fontFamily: 'Helvetica-Bold', fontSize: 9, color: TEXT_BLACK, textAlign: 'left', textTransform: 'uppercase' },
//   bodyContainer: { paddingHorizontal: 40 },
//   watermark: {
//     position: 'absolute', 
//     top: 350, 
//     left: 0, 
//     right: 0, 
//     textAlign: 'center',
//     opacity: 0.1,        
//     transform: 'rotate(-45deg)', 
//     zIndex: -1,
//   },
//   watermarkText: {
//     fontSize: 40, 
//     fontFamily: 'Helvetica-Bold', 
//     color: BRAND_RED,
//   },
//   title: {
//     fontSize: 16, fontFamily: 'Times-Bold', textAlign: 'center',
//     textDecoration: 'underline', textTransform: 'uppercase', marginTop: 10, marginBottom: 20,
//   },
//   text: { marginBottom: 12, textAlign: 'justify', fontSize: 11 },
//   bold: { fontFamily: 'Times-Bold' },
//   highlightText: { color: BRAND_RED, fontFamily: 'Times-Bold' },
//   table: { display: 'table', width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: BRAND_RED, marginBottom: 20 },
//   tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: BRAND_RED, minHeight: 25, alignItems: 'center' },
//   tableRowLast: { flexDirection: 'row', minHeight: 25, alignItems: 'center' },
//   colLabel: { width: '25%', borderRightWidth: 1, borderRightColor: BRAND_RED, padding: 6 },
//   colValue: { width: '25%', borderRightWidth: 1, borderRightColor: BRAND_RED, padding: 6 },
//   colValueLast: { width: '25%', padding: 6 },
//   labelText: { fontSize: 9, fontFamily: 'Helvetica-Bold' },
//   valueText: { fontSize: 10, fontFamily: 'Times-Roman' },
//   listContainer: { marginTop: 5, marginBottom: 15 },
//   listItem: { flexDirection: 'row', marginBottom: 8 },
//   bullet: { width: 15, fontSize: 14, marginLeft: 5 },
//   listContent: { flex: 1, textAlign: 'justify', fontSize: 11 },
//   footer: {
//     position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
//     backgroundColor: BRAND_RED, flexDirection: 'row',
//     justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20,
//   },
//   footerText: { color: '#FFF', fontSize: 9, fontFamily: 'Helvetica-Bold' },
// });

// const formatCurrency = (amount) => `Rs. ${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0 }).format(amount || 0)}`;
// const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "__________";

// const IndividualAgreementdetail = ({ investor, investments }) => {
  
//   const uniqueInvestments = useMemo(() => {
//     // 1. SAFETY CHECK (Fixes the crash)
//     if (!investments) return [];
    
//     const list = Array.isArray(investments) ? investments : [investments];
    
//     // 2. Filter out empty items first
//     const validList = list.filter(item => item && item.investId);
    
//     return validList.filter((item, index, self) => 
//       index === self.findIndex((t) => (t.investId === item.investId))
//     );
//   }, [investments]);

//   // Handle Loading/Empty State
//   if (!investor || uniqueInvestments.length === 0) {
//       return <Document><Page size="A4"><Text>No Data Available</Text></Page></Document>;
//   }

//   return (
//     <Document>
//       {uniqueInvestments.map((inv, index) => {
//         const isReinvestment = (inv.reinvested === true || inv.reinvested === "true");
//         const typeLabel = isReinvestment ? "Reinvestment" : "Initial Investment";
//         const amountSentence = isReinvestment ? "The Reinvested Amount" : "The Invested Amount";
//         const bodyWord = isReinvestment ? "reinvested" : "invested";
//         let parentId = null;
//         if (isReinvestment && inv.investId && inv.investId.includes('.')) {
//             parentId = inv.investId.split('.')[0];
//         }

//         // --- DATABASE CONNECTION LOGIC (NO STYLE CHANGES) ---
        
//         // 1. INVESTOR DETAILS:
//         // Use specific investment overrides if available (from form), else use global investor profile
//         const displayFatherName = inv.fatherName || investor.fatherName || investor.spouseName || "N/A";
//         const displayAddress = inv.address || investor.address || "N/A";
//         const displayAadhaar = inv.aadhaarNo || investor.aadhaarNo || "N/A";
//         const displayTransactionId = inv.transactionId || "N/A";
//         // 2. NOMINEE DETAILS:
//         // These fields strictly come from the 'inv' object (Specific Investment Data from DB)
//         // This ensures every page (investment) has its own unique nominee if saved in DB
//         const displayNomineeName = inv.nomineeName || "N/A";
//         const displayRelationship = inv.nomineeRelationship || "N/A";
//         const displayNomineeAadhaar = inv.nomineeAadhaarNo || "N/A";
//         const displayNomineeAddress = inv.nomineeAddress || "N/A";

//         return (
//           <Page key={index} size="A4" style={styles.page}>
//             {/* Header */}
//             <View style={styles.headerContainer}>
//               <View style={styles.headerGraphics}>
//                 <Svg width="600" height="60" viewBox="0 0 600 60">
//                     <Polygon points="0,0 280,0 230,60 0,60" fill={BRAND_RED} />
//                     <Polygon points="295,0 310,0 260,60 245,60" fill={BRAND_RED} />
//                     <Polygon points="325,0 340,0 290,60 275,60" fill={BRAND_RED} />
//                     <Polygon points="355,0 370,0 320,60 305,60" fill={BRAND_RED} />
//                     <Polygon points="385,0 400,0 350,60 335,60" fill={BRAND_RED} />
//                     <Polygon points="415,0 430,0 380,60 365,60" fill={BRAND_RED} />
//                 </Svg>
//               </View>
//               <View style={styles.headerContent}>
//                 <View style={styles.headerLeft}>
//                     <View style={styles.logoWhiteBox}>
//                          <Image src="/logo2.jpeg" style={styles.logoImage} />
//                     </View>
//                 </View>
//                 <View style={styles.headerRight}>
//                     <Text style={styles.addressLine}>34-23, AAK STREET</Text>
//                     <Text style={styles.addressLine}>EAST GATE, THANJAVUR-613001</Text>
//                     <Text style={styles.addressLine}>TAMILNADU, INDIA</Text>
//                 </View>
//               </View>
//             </View>

//             {/* Body */}
//             <View style={styles.bodyContainer}>
//               <View style={styles.watermark} fixed><Text style={styles.watermarkText}>COMPUTER GENERATED</Text></View>
//               <Text style={styles.title}>INVESTMENT AGREEMENT</Text>

//               <Text style={styles.text}>
//                 This Agreement executed on <Text style={styles.bold}>{formatDate(inv.agreementDate)}</Text> at Thanjavur by MRG Engineering and with the below listed parties:
//               </Text>

//               {/* TABLE */}
//               <View style={styles.table}>
                
//                 {/* Row 1: Names */}
//                 <View style={styles.tableRow}>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>INVESTOR Name</Text></View>
//                   <View style={styles.colValue}><Text style={styles.valueText}>{investor.name}</Text></View>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>INVESTOR Nominee</Text></View>
//                   <View style={styles.colValueLast}><Text style={styles.valueText}>{displayNomineeName}</Text></View>
//                 </View>

//                 {/* Row 2: Relation */}
//                 <View style={styles.tableRow}>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>S/o </Text></View>
//                   <View style={styles.colValue}><Text style={styles.valueText}>{displayFatherName}</Text></View>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>Relationship</Text></View>
//                   <View style={styles.colValueLast}><Text style={styles.valueText}>{displayRelationship}</Text></View>
//                 </View>

//                 {/* Row 3: Aadhaar */}
//                 <View style={styles.tableRow}>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>Aadhaar No</Text></View>
//                   <View style={styles.colValue}><Text style={styles.valueText}>{displayAadhaar}</Text></View>
//                    <View style={styles.colLabel}><Text style={styles.labelText}>Nominee Aadhaar No</Text></View>
//                   <View style={styles.colValueLast}><Text style={styles.valueText}>{displayNomineeAadhaar}</Text></View>
//                 </View>
                
//                 {/* Row 4: Address (FIXED ROW) */}
//                 <View style={styles.tableRow}>
//                    <View style={styles.colLabel}><Text style={styles.labelText}>Address</Text></View>
//                    <View style={styles.colValue}><Text style={styles.valueText}>{displayAddress}</Text></View>
//                    <View style={styles.colLabel}><Text style={styles.labelText}>Nominee Address</Text></View>
//                    <View style={styles.colValueLast}><Text style={styles.valueText}>{displayNomineeAddress}</Text></View>
//                 </View>

//                 {/* Row 5: ID Info */}
//                 <View style={styles.tableRowLast}>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>Investment ID</Text></View>
//                   <View style={styles.colValue}><Text style={[styles.valueText, styles.bold]}>{inv.investId}</Text></View>
//                   <View style={styles.colLabel}><Text style={styles.labelText}>Type</Text></View>
//                   <View style={styles.colValueLast}>
//                     <Text style={[styles.valueText, styles.bold, isReinvestment ? styles.highlightText : {}]}>{typeLabel}</Text>
//                     {parentId && <Text style={{ fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#444', marginTop: 2 }}>(Parent: {parentId})</Text>}
//                   </View>
//                 </View>
//               </View>

//               <Text style={styles.text}>The INVESTOR agrees to invest in the venture and policy of the COMPANY for <Text style={styles.bold}>{inv.lockinYears || 3} Years</Text>.</Text>
//            {/* INVESTMENT SUMMARY SENTENCE */}
// <Text style={styles.text}>
//   {amountSentence}: <Text style={styles.bold}>{formatCurrency(inv.amount)}</Text> received on <Text style={styles.bold}>{formatDate(inv.date)}</Text>
  
//   {/* Add Investor ID if exists */}
//   {investor.investorId ? ' for Investor ID: ' : ''}
//   {investor.investorId ? <Text style={styles.bold}>{investor.investorId}</Text> : ''}

//   {/* Add Account Number if exists */}
//   {/* {inv.accountNumber ? ' into Account No: ' : ''}
//   {inv.accountNumber ? <Text style={styles.bold}>{inv.accountNumber}</Text> : ''} */}

//   {/* Existing Transaction ID logic */}
//   {inv.transactionId ? ` and  Transaction No: ` : ''}
//   {inv.transactionId ? <Text style={styles.bold}>{inv.transactionId}</Text> : ''}
//   .
// </Text>
              
//               <Text style={styles.text}>The INVESTOR understands the laws of investment and both the involved parties agree to the following terms and conditions of this contract agreement:</Text>
//               <View style={styles.listContainer}>
//                 <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR will be paid Profit/Loss on {bodyWord} amount either by cheque/cash after <Text style={styles.bold}>{inv.lockinYears || 3} years</Text> from the day of execution of the agreement.</Text></View>
//                 <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR agrees for the lock-in period of {bodyWord} amount till <Text style={styles.bold}>{inv.lockinYears || 3} years</Text> from the date of investment (Maturity: <Text style={styles.bold}>{formatDate(inv.maturityDate)}</Text>).</Text></View>
//                 <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR agrees to keep track of the developments of the Company or the policy during the course of the agreement via checking our newsletters.</Text></View>
//                 <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR should not interfere in any of the decision made by the Company under any circumstances.</Text></View>
//                 <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR is aware that We strictly follow Islamic Shariah rulings in our business and We will not indulge anything against Islamic Shariah compliance.</Text></View>
//               </View>
//               <Text style={styles.text}>Our Company feels delighted to welcome any progressive suggestions given by the INVESTOR for the growth of the business.</Text>
//               <Text style={[styles.text, { marginTop: 15 }]}>This agreement has been executed as on <Text style={styles.bold}>{formatDate(inv.agreementDate)}</Text> and shall remain into effect for {inv.lockinYears || 3} Years until the validation of agreement dated on <Text style={styles.bold}>{formatDate(inv.maturityDate)}</Text>.</Text>
//             </View>

//             <View style={styles.footer}>
//               <View style={{flexDirection:'row', alignItems:'center'}}><Text style={styles.footerText}>+91 63814 86157</Text></View>
//               <View style={{flexDirection:'row', alignItems:'center'}}><Text style={styles.footerText}>md@mrgengg.com</Text></View>
//               <View style={{flexDirection:'row', alignItems:'center'}}><Text style={styles.footerText}>GST NO: 33GHYPM0523F1Z8</Text></View>
//             </View>
//           </Page>
//         );
//       })}
//     </Document>
//   );
// };

// export default IndividualAgreementdetail;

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

// --- BRAND COLORS & CONSTANTS ---
const TEXT_BLACK = '#000000';

// --- THEME STYLE FACTORY ---
// This function dynamically generates the stylesheet based on the passed color
const createThemeStyles = (themeColor) => StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingBottom: 35,
    fontFamily: 'Times-Roman',
    fontSize: 10.2,
    lineHeight: 1.15,
    color: TEXT_BLACK,
    position: 'relative',
  },
  headerContainer: {
    height: 60,
    width: '100%',
    marginBottom: 20,
    position: 'relative',
  },
  headerGraphics: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    zIndex: -1,
  },
  headerContent: {
    flexDirection: 'row',
    height: 60,
    width: '100%',
    alignItems: 'center',
  },
  headerLeft: {
    width: 300, 
    height: '80%',
    justifyContent: 'center',
    paddingLeft: 20,
  },
  logoWhiteBox: {
    backgroundColor: '#FFFFFF',
    width: 150,
    height: 50,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,      
    borderColor: themeColor, 
  },
  logoImage: {
    width: 130,
    height: 'auto',
    objectFit: 'contain',
  },
  headerRight: {
    flex: 1,
    height: '100%',
    justifyContent: 'center', 
    alignItems: 'flex-start', 
    paddingLeft: 135,          
  },
  addressLine: { fontFamily: 'Helvetica-Bold', fontSize: 9, color: TEXT_BLACK, textAlign: 'left', textTransform: 'uppercase' },
  bodyContainer: { paddingHorizontal: 40 },
  watermark: {
    position: 'absolute', 
    top: 350, 
    left: 0, 
    right: 0, 
    textAlign: 'center',
    opacity: 0.1,        
    transform: 'rotate(-45deg)', 
    zIndex: -1,
  },
  watermarkText: {
    fontSize: 40, 
    fontFamily: 'Helvetica-Bold', 
    color: themeColor,
  },
  title: {
    fontSize: 16, fontFamily: 'Times-Bold', textAlign: 'center',
    textDecoration: 'underline', textTransform: 'uppercase', marginTop: 10, marginBottom: 20,
  },
  text: { marginBottom: 12, textAlign: 'justify', fontSize: 11 },
  bold: { fontFamily: 'Times-Bold' },
  highlightText: { color: themeColor, fontFamily: 'Times-Bold' },
  table: { display: 'table', width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: themeColor, marginBottom: 20 },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: themeColor, minHeight: 25, alignItems: 'center' },
  tableRowLast: { flexDirection: 'row', minHeight: 25, alignItems: 'center' },
  colLabel: { width: '25%', borderRightWidth: 1, borderRightColor: themeColor, padding: 6 },
  colValue: { width: '25%', borderRightWidth: 1, borderRightColor: themeColor, padding: 6 },
  colValueLast: { width: '25%', padding: 6 },
  labelText: { fontSize: 9, fontFamily: 'Helvetica-Bold' },
  valueText: { fontSize: 10, fontFamily: 'Times-Roman' },
  listContainer: { marginTop: 5, marginBottom: 15 },
  listItem: { flexDirection: 'row', marginBottom: 8 },
  bullet: { width: 15, fontSize: 14, marginLeft: 5 },
  listContent: { flex: 1, textAlign: 'justify', fontSize: 11 },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 40,
    backgroundColor: themeColor, flexDirection: 'row',
    justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20,
  },
  footerText: { color: '#FFF', fontSize: 9, fontFamily: 'Helvetica-Bold' },
});

// Pre-compute the two themes
const greenStyles = createThemeStyles('#166534');
const redStyles = createThemeStyles('#E53935');

// --- HELPERS ---
const formatCurrency = (amount) => `Rs. ${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0 }).format(amount || 0)}`;
const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "__________";

const IndividualAgreementdetail = ({ investor, investments }) => {
  
  const uniqueInvestments = useMemo(() => {
    // 1. SAFETY CHECK
    if (!investments) return [];
    
    const list = Array.isArray(investments) ? investments : [investments];
    
    // 2. Filter out empty items first
    const validList = list.filter(item => item && item.investId);
    
    return validList.filter((item, index, self) => 
      index === self.findIndex((t) => (t.investId === item.investId))
    );
  }, [investments]);

  // Handle Loading/Empty State
  if (!investor || uniqueInvestments.length === 0) {
      return <Document><Page size="A4"><Text>No Data Available</Text></Page></Document>;
  }

  return (
    <Document>
      {uniqueInvestments.map((inv, index) => {
        // --- THEME CHECKING LOGIC ---
        // Check if agreementDate is on or after Jan 1, 2026
        const isNewTheme = inv.agreementDate && new Date(inv.agreementDate) >= new Date('2026-01-01T00:00:00');
        
        // Apply the correct theme dynamically per iteration
        const styles = isNewTheme ? redStyles : greenStyles;
        const currentBrandColor = isNewTheme ? '#E53935' : '#166534';
        const logoSrc = isNewTheme ? '/logo2.jpeg' : '/icons/logo3.png';

        // --- DATA LOGIC ---
        const isReinvestment = (inv.reinvested === true || inv.reinvested === "true");
        const typeLabel = isReinvestment ? "Reinvestment" : "Initial Investment";
        const amountSentence = isReinvestment ? "The Reinvested Amount" : "The Invested Amount";
        const bodyWord = isReinvestment ? "reinvested" : "invested";
        let parentId = null;
        if (isReinvestment && inv.investId && inv.investId.includes('.')) {
            parentId = inv.investId.split('.')[0];
        }
        
        const displayFatherName = inv.fatherName || investor.fatherName || investor.spouseName || "N/A";
        const displayAddress = inv.address || investor.address || "N/A";
        const displayAadhaar = inv.aadhaarNo || investor.aadhaarNo || "N/A";
        const displayNomineeName = inv.nomineeName || "N/A";
        const displayRelationship = inv.nomineeRelationship || "N/A";
        const displayNomineeAadhaar = inv.nomineeAadhaarNo || "N/A";
        const displayNomineeAddress = inv.nomineeAddress || "N/A";

        return (
          <Page key={index} size="A4" style={styles.page}>
            {/* Header */}
            <View style={styles.headerContainer}>
              <View style={styles.headerGraphics}>
                <Svg width="600" height="60" viewBox="0 0 600 60">
                    <Polygon points="0,0 280,0 230,60 0,60" fill={currentBrandColor} />
                    <Polygon points="295,0 310,0 260,60 245,60" fill={currentBrandColor} />
                    <Polygon points="325,0 340,0 290,60 275,60" fill={currentBrandColor} />
                    <Polygon points="355,0 370,0 320,60 305,60" fill={currentBrandColor} />
                    <Polygon points="385,0 400,0 350,60 335,60" fill={currentBrandColor} />
                    <Polygon points="415,0 430,0 380,60 365,60" fill={currentBrandColor} />
                </Svg>
              </View>
              <View style={styles.headerContent}>
                <View style={styles.headerLeft}>
                    <View style={styles.logoWhiteBox}>
                         <Image src={logoSrc} style={styles.logoImage} />
                    </View>
                </View>
                <View style={styles.headerRight}>
                    <Text style={styles.addressLine}>34-23, AAK STREET</Text>
                    <Text style={styles.addressLine}>EAST GATE, THANJAVUR-613001</Text>
                    <Text style={styles.addressLine}>TAMILNADU, INDIA</Text>
                </View>
              </View>
            </View>

            {/* Body */}
            <View style={styles.bodyContainer}>
              <View style={styles.watermark} fixed><Text style={styles.watermarkText}>COMPUTER GENERATED</Text></View>
              <Text style={styles.title}>INVESTMENT AGREEMENT</Text>

              <Text style={styles.text}>
                This Agreement executed on <Text style={styles.bold}>{formatDate(inv.agreementDate)}</Text> at Thanjavur by MRG Engineering and with the below listed parties:
              </Text>

              {/* TABLE */}
              <View style={styles.table}>
                
                {/* Row 1: Names */}
                <View style={styles.tableRow}>
                  <View style={styles.colLabel}><Text style={styles.labelText}>INVESTOR Name</Text></View>
                  <View style={styles.colValue}><Text style={styles.valueText}>{investor.name}</Text></View>
                  <View style={styles.colLabel}><Text style={styles.labelText}>INVESTOR Nominee</Text></View>
                  <View style={styles.colValueLast}><Text style={styles.valueText}>{displayNomineeName}</Text></View>
                </View>

                {/* Row 2: Relation */}
                <View style={styles.tableRow}>
                  <View style={styles.colLabel}><Text style={styles.labelText}>S/o </Text></View>
                  <View style={styles.colValue}><Text style={styles.valueText}>{displayFatherName}</Text></View>
                  <View style={styles.colLabel}><Text style={styles.labelText}>Relationship</Text></View>
                  <View style={styles.colValueLast}><Text style={styles.valueText}>{displayRelationship}</Text></View>
                </View>

                {/* Row 3: Aadhaar */}
                <View style={styles.tableRow}>
                  <View style={styles.colLabel}><Text style={styles.labelText}>Aadhaar No</Text></View>
                  <View style={styles.colValue}><Text style={styles.valueText}>{displayAadhaar ? "[Aadhaar Redacted]" : "N/A"}</Text></View>
                   <View style={styles.colLabel}><Text style={styles.labelText}>Nominee Aadhaar No</Text></View>
                  <View style={styles.colValueLast}><Text style={styles.valueText}>{displayNomineeAadhaar ? "[Aadhaar Redacted]" : "N/A"}</Text></View>
                </View>
                
                {/* Row 4: Address (FIXED ROW) */}
                <View style={styles.tableRow}>
                   <View style={styles.colLabel}><Text style={styles.labelText}>Address</Text></View>
                   <View style={styles.colValue}><Text style={styles.valueText}>{displayAddress}</Text></View>
                   <View style={styles.colLabel}><Text style={styles.labelText}>Nominee Address</Text></View>
                   <View style={styles.colValueLast}><Text style={styles.valueText}>{displayNomineeAddress}</Text></View>
                </View>

                {/* Row 5: ID Info */}
                <View style={styles.tableRowLast}>
                  <View style={styles.colLabel}><Text style={styles.labelText}>Investment ID</Text></View>
                  <View style={styles.colValue}><Text style={[styles.valueText, styles.bold]}>{inv.investId}</Text></View>
                  <View style={styles.colLabel}><Text style={styles.labelText}>Type</Text></View>
                  <View style={styles.colValueLast}>
                    <Text style={[styles.valueText, styles.bold, isReinvestment ? styles.highlightText : {}]}>{typeLabel}</Text>
                    {parentId && <Text style={{ fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#444', marginTop: 2 }}>(Parent: {parentId})</Text>}
                  </View>
                </View>
              </View>

              <Text style={styles.text}>The INVESTOR agrees to invest in the venture and policy of the COMPANY for <Text style={styles.bold}>{inv.lockinYears || 3} Years</Text>.</Text>
           {/* INVESTMENT SUMMARY SENTENCE */}
            <Text style={styles.text}>
              {amountSentence}: <Text style={styles.bold}>{formatCurrency(inv.amount)}</Text> received on <Text style={styles.bold}>{formatDate(inv.date)}</Text>
              
              {/* Add Investor ID if exists */}
              {investor.investorId ? ' for Investor ID: ' : ''}
              {investor.investorId ? <Text style={styles.bold}>{investor.investorId}</Text> : ''}

              {/* Existing Transaction ID logic */}
              {inv.transactionId ? ` and  Transaction No: ` : ''}
              {inv.transactionId ? <Text style={styles.bold}>{inv.transactionId}</Text> : ''}
              .
            </Text>
              
              <Text style={styles.text}>The INVESTOR understands the laws of investment and both the involved parties agree to the following terms and conditions of this contract agreement:</Text>
              <View style={styles.listContainer}>
                <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR will be paid Profit/Loss on {bodyWord} amount either by cheque/cash after <Text style={styles.bold}>{inv.lockinYears || 3} years</Text> from the day of execution of the agreement.</Text></View>
                <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR agrees for the lock-in period of {bodyWord} amount till <Text style={styles.bold}>{inv.lockinYears || 3} years</Text> from the date of investment (Maturity: <Text style={styles.bold}>{formatDate(inv.maturityDate)}</Text>).</Text></View>
                <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR agrees to keep track of the developments of the Company or the policy during the course of the agreement via checking our newsletters.</Text></View>
                <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR should not interfere in any of the decision made by the Company under any circumstances.</Text></View>
                <View style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listContent}>The INVESTOR is aware that We strictly follow Islamic Shariah rulings in our business and We will not indulge anything against Islamic Shariah compliance.</Text></View>
              </View>
              <Text style={styles.text}>Our Company feels delighted to welcome any progressive suggestions given by the INVESTOR for the growth of the business.</Text>
              <Text style={[styles.text, { marginTop: 15 }]}>This agreement has been executed as on <Text style={styles.bold}>{formatDate(inv.agreementDate)}</Text> and shall remain into effect for {inv.lockinYears || 3} Years until the validation of agreement dated on <Text style={styles.bold}>{formatDate(inv.maturityDate)}</Text>.</Text>
            </View>

            <View style={styles.footer}>
              <View style={{flexDirection:'row', alignItems:'center'}}><Text style={styles.footerText}>+91 63814 86157</Text></View>
              <View style={{flexDirection:'row', alignItems:'center'}}><Text style={styles.footerText}>md@mrgengg.com</Text></View>
              <View style={{flexDirection:'row', alignItems:'center'}}><Text style={styles.footerText}>GST NO: 33GHYPM0523F1Z8</Text></View>
            </View>
          </Page>
        );
      })}
    </Document>
  );
};

export default IndividualAgreementdetail;