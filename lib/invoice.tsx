import React from "react";
import { Document, Page, Text, View, StyleSheet, pdf } from "@react-pdf/renderer";

// Define styles for the PDF invoice
const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    padding: 40,
    lineHeight: 1.5,
    color: "#334155",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 20,
    marginBottom: 20,
  },
  companyName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#10b981", // Emerald-500 brand color
  },
  companyDetails: {
    marginTop: 5,
    color: "#64748b",
    fontSize: 8,
  },
  invoiceTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    color: "#0f172a",
  },
  invoiceDetails: {
    marginTop: 5,
    textAlign: "right",
    color: "#64748b",
    fontSize: 8,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0f172a",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 5,
    marginBottom: 8,
  },
  billTo: {
    color: "#0f172a",
  },
  table: {
    display: "flex",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    alignItems: "center",
    minHeight: 24,
  },
  tableHeader: {
    backgroundColor: "#f8fafc",
    fontWeight: "bold",
    color: "#0f172a",
  },
  colDescription: {
    width: "55%",
    paddingLeft: 10,
    paddingRight: 10,
  },
  colQty: {
    width: "15%",
    textAlign: "center",
  },
  colAmount: {
    width: "30%",
    textAlign: "right",
    paddingRight: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  totalLabel: {
    width: "40%",
    textAlign: "right",
    paddingRight: 10,
    fontWeight: "bold",
    color: "#0f172a",
  },
  totalVal: {
    width: "30%",
    textAlign: "right",
    paddingRight: 10,
    fontWeight: "bold",
    color: "#10b981",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 40,
    right: 40,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 15,
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 8,
  },
});

export interface InvoiceData {
  invoiceId: string;
  date: string;
  clientName: string;
  companyName: string;
  clientEmail: string;
  clientPhone: string;
  clientAddress: string;
  plan: string;
  billingCycle: string;
  price: number;
  zonesCount: number;
}

// React PDF Document Component
export const InvoiceDocument: React.FC<{ data: InvoiceData }> = ({ data }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header HUD */}
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>Vigilant IT Solution Ltd</Text>
            <Text style={styles.companyDetails}>Sovereign Cloud & Custom Engineering</Text>
            <Text style={styles.companyDetails}>Office 19669 182-184 High Street North East Ham London E6 2JA | admin@vigilantitsolution.com</Text>
          </View>
          <View>
            <Text style={styles.invoiceTitle}>TAX INVOICE</Text>
            <Text style={styles.invoiceDetails}>Invoice #: {data.invoiceId}</Text>
            <Text style={styles.invoiceDetails}>Date: {data.date}</Text>
            <Text style={styles.invoiceDetails}>Status: PAID</Text>
          </View>
        </View>

        {/* Bill To Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BILL TO</Text>
          <Text style={[styles.billTo, { fontWeight: "bold" }]}>{data.clientName}</Text>
          <Text style={styles.billTo}>{data.companyName}</Text>
          <Text style={styles.billTo}>{data.clientEmail}</Text>
          <Text style={styles.billTo}>{data.clientPhone}</Text>
          <Text style={styles.billTo}>{data.clientAddress}</Text>
        </View>

        {/* Itemized Table */}
        <View style={styles.sectionTitle}>
          <Text style={{ fontWeight: "bold", color: "#0f172a" }}>LINE ITEMS</Text>
        </View>
        <View style={styles.table}>
          {/* Table Header */}
          <View style={[styles.tableRow, styles.tableHeader]}>
            <View style={styles.colDescription}><Text style={{ fontWeight: "bold" }}>Description</Text></View>
            <View style={styles.colQty}><Text style={{ fontWeight: "bold" }}>Qty</Text></View>
            <View style={styles.colAmount}><Text style={{ fontWeight: "bold" }}>Amount</Text></View>
          </View>
          {/* Table Row */}
          <View style={styles.tableRow}>
            <View style={styles.colDescription}>
              <Text>Miracle OS — {data.plan} Plan ({data.billingCycle})</Text>
              <Text style={{ color: "#64748b", fontSize: 8 }}>Provisioned Node Handover with {data.zonesCount} selected zones</Text>
            </View>
            <View style={styles.colQty}><Text>1</Text></View>
            <View style={styles.colAmount}><Text>${data.price.toLocaleString()}.00</Text></View>
          </View>
        </View>

        {/* Totals Breakdown */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal:</Text>
          <Text style={[styles.totalVal, { color: "#334155" }]}>${data.price.toLocaleString()}.00</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tax / VAT (0%):</Text>
          <Text style={[styles.totalVal, { color: "#334155" }]}>$0.00</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Paid (USD):</Text>
          <Text style={styles.totalVal}>${data.price.toLocaleString()}.00</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>Thank you for choosing Miracle OS. Your sovereign cloud node deployment has been successfully provisioned.</Text>
          <Text style={{ marginTop: 5 }}>Vigilant IT Solution Ltd © 2026. All rights reserved.</Text>
        </View>
      </Page>
    </Document>
  );
};

// Helper function to render the PDF to a Node Buffer
export async function generateInvoicePdfBuffer(data: InvoiceData): Promise<Buffer> {
  const doc = <InvoiceDocument data={data} />;
  const stream = await pdf(doc).toBuffer();
  return stream as unknown as Buffer;
}
