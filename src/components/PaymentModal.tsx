import React, { useState } from 'react';
import { MaintenanceBill } from '../types';
import { CreditCard, CheckCircle2, Shield, Download, Printer, X, Sparkles, Building } from 'lucide-react';

interface PaymentModalProps {
  bill: MaintenanceBill | null;
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ bill, isOpen, onClose, onPaymentSuccess }) => {
  const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'CARD' | 'NETBANKING'>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receiptData, setReceiptData] = useState<any | null>(null);

  if (!isOpen || !bill) return null;

  const handlePayNow = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          billId: bill.id,
          paymentMethod: selectedMethod === 'UPI' ? 'UPI (Google Pay)' : selectedMethod === 'CARD' ? 'Visa Card ending in 4242' : 'Net Banking (HDFC)',
          paymentId: `TXN_${Date.now().toString().slice(-8)}`
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setReceiptData({
          receiptNo: `REC-2026-${bill.flatNo.replace('-', '')}-${Math.floor(1000 + Math.random() * 9000)}`,
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          txnId: data.bill.transactionId,
          amount: bill.totalAmount,
          method: data.bill.paymentMethod,
          flatNo: bill.flatNo,
          residentName: bill.residentName,
          month: bill.month
        });
        onPaymentSuccess();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-base">
              {receiptData ? 'Official Payment Receipt' : 'Maintenance Payment Checkout'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {receiptData ? (
          /* Receipt Success Screen */
          <div id="printable-receipt" className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Payment Successful!</h4>
              <p className="text-xs text-slate-500">Transaction verified and logged into society accounts.</p>
            </div>

            {/* Printable Receipt Card */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center space-x-1.5 font-bold text-slate-800">
                  <Building className="w-4 h-4 text-emerald-600" />
                  <span>SmartSociety Resident Receipt</span>
                </div>
                <span className="font-mono text-slate-500">{receiptData.receiptNo}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-slate-700">
                <div>
                  <span className="text-slate-400 block">Resident</span>
                  <span className="font-semibold text-slate-900">{receiptData.residentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Flat / Unit</span>
                  <span className="font-semibold text-slate-900">{receiptData.flatNo}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Billing Period</span>
                  <span className="font-semibold text-slate-900">{receiptData.month}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Payment Date</span>
                  <span className="font-semibold text-slate-900">{receiptData.date}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Payment Mode</span>
                  <span className="font-semibold text-slate-900">{receiptData.method}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Txn Reference</span>
                  <span className="font-mono text-slate-900">{receiptData.txnId}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between font-bold text-sm text-slate-900">
                <span>Amount Paid:</span>
                <span className="text-emerald-600 text-base">₹{receiptData.amount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 py-2.5 bg-slate-800 text-white rounded-lg font-semibold text-xs hover:bg-slate-900 flex items-center justify-center space-x-2 shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 bg-emerald-600 text-white rounded-lg font-semibold text-xs hover:bg-emerald-700 shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Payment Form Screen */
          <div className="p-6 space-y-6">
            
            {/* Bill Summary Box */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Flat No: <strong className="text-slate-800">{bill.flatNo} ({bill.residentName})</strong></span>
                <span>Period: <strong className="text-slate-800">{bill.month}</strong></span>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-200 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Monthly Maintenance Base</span>
                  <span>₹{bill.baseAmount.toLocaleString('en-IN')}</span>
                </div>
                {bill.lateFee > 0 && (
                  <div className="flex justify-between text-amber-600 font-medium">
                    <span>Late Payment Surcharge</span>
                    <span>+ ₹{bill.lateFee}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-sm font-bold text-slate-900 pt-1 border-t border-slate-200">
                  <span>Total Payable Amount</span>
                  <span className="text-emerald-600 text-base">₹{bill.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 block">Select Payment Gateway / Method</label>
              
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMethod('UPI')}
                  className={`p-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                    selectedMethod === 'UPI'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="block font-bold">UPI / QR</span>
                  <span className="text-[10px] text-slate-500 block">GPay, PhonePe</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('CARD')}
                  className={`p-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                    selectedMethod === 'CARD'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="block font-bold">Card</span>
                  <span className="text-[10px] text-slate-500 block">Debit / Credit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod('NETBANKING')}
                  className={`p-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                    selectedMethod === 'NETBANKING'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="block font-bold">NetBanking</span>
                  <span className="text-[10px] text-slate-500 block">HDFC, ICICI, SBI</span>
                </button>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg flex items-center space-x-2 text-[11px] text-emerald-800 border border-emerald-200">
              <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>256-bit SSL encrypted razorpay test gateway transaction.</span>
            </div>

            <button
              type="button"
              onClick={handlePayNow}
              disabled={isProcessing}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Processing Payment...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Pay ₹{bill.totalAmount.toLocaleString('en-IN')} Now</span>
                </>
              )}
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
