
import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Table from "../../components/ui/Table";

// Dummy fee data for demonstration
const dummyFee = {
    balance: 1200,
    nextDue: "2025-10-15",
    breakdown: [
        { label: "Tuition", amount: 900 },
        { label: "Library Fee", amount: 100 },
        { label: "Lab Fee", amount: 200 },
    ],
    savedMethods: [
        { type: "Visa", last4: "1234" },
        { type: "Mastercard", last4: "5678" },
    ],
    plan: {
        paid: 800,
        total: 1200,
        nextDue: "2025-11-15",
    },
    transactions: [
        { date: "2025-09-01", amount: 400, method: "Visa", status: "Paid" },
        { date: "2025-09-15", amount: 400, method: "Mastercard", status: "Paid" },
        { date: "2025-10-01", amount: 400, method: "Visa", status: "Pending" },
    ],
};

// Dummy chart component for Payment History (replace with real chart if available)
function CustomLineChart({ data }: { data: any[] }) {
    // For demo, just render a placeholder
    return (
        <div className="flex items-center justify-center h-full text-gray-400 bg-gray-100 rounded-lg">
            [Payment History Chart Placeholder]
        </div>
    );
}

function getPaymentHistoryData(transactions: any[]) {
    // For demo, just return transactions
    return transactions;
}

export default function StudentFees() {
    const [showBreakdown, setShowBreakdown] = useState(false);
    const [showInvoice, setShowInvoice] = useState(false);
    const [showAddMethod, setShowAddMethod] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState(dummyFee.savedMethods[0]?.last4 || "");
    const [paying, setPaying] = useState(false);
    const [historyFilter, setHistoryFilter] = useState("all");
    const [showPayModal, setShowPayModal] = useState(false); // State for the new modal

    // Payment handler (dummy)
    function handlePay() {
        setPaying(true);
        setTimeout(() => {
            setPaying(false);
            // Replaced alert with a more user-friendly modal close and message
            setShowPayModal(false);
            // In a real app, you would update the balance here
        }, 1500);
    }

    return (
        <DashboardLayout role="student">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b border-gray-200 pb-4">
                💳 Fee Payment Hub
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                {/* FINANCIAL SNAPSHOT */}
                <Card title="Your Financial Snapshot" className="md:col-span-1 lg:col-span-1 shadow-md">
                    <div className="text-4xl font-extrabold text-indigo-600 mb-2">
                        ${dummyFee.balance.toLocaleString()}
                    </div>
                    <div className="text-sm font-medium text-gray-600 mb-4">
                        Next Due: <span className="font-semibold text-gray-800">{dummyFee.nextDue}</span>
                    </div>
                    <div className="relative w-full bg-gray-200 rounded-full h-2 mb-4">
                        <div 
                            className="bg-indigo-500 h-full rounded-full" 
                            style={{ width: `${Math.min(100, (dummyFee.balance / 2000) * 100)}%` }} // Adjusted progress based on balance
                        />
                    </div>
                    <Button 
                        variant="primary" 
                        className="w-full mb-2" 
                        onClick={() => setShowPayModal(true)}
                        disabled={paying}
                    >
                        Pay Now
                    </Button>
                    <button 
                        className="text-xs text-indigo-600 underline hover:text-indigo-800" 
                        onClick={() => setShowBreakdown(v => !v)}
                    >
                        {showBreakdown ? "Hide" : "Show"} Fee Breakdown
                    </button>
                    {showBreakdown && (
                        <ul className="mt-4 space-y-2 text-sm text-gray-700">
                            {dummyFee.breakdown.map((b, i) => (
                                <li key={i} className="flex justify-between border-b border-gray-100 pb-1">
                                    <span>{b.label}</span>
                                    <span className="font-medium">${b.amount}</span>
                                </li>
                            ))}
                            <li className="flex justify-between font-bold text-gray-900 pt-2">
                                <span>Total</span>
                                <span>${dummyFee.breakdown.reduce((sum, b) => sum + b.amount, 0)}</span>
                            </li>
                        </ul>
                    )}
                </Card>

                {/* NEW FEATURE: PAYMENT HISTORY GRAPH */}
                <Card title="Payment History" className="md:col-span-2 lg:col-span-2 shadow-md">
                    <p className="text-sm text-gray-500 mb-4">Cumulative payments over time.</p>
                    <div className="h-64">
                        <CustomLineChart data={getPaymentHistoryData(dummyFee.transactions)} />
                    </div>
                </Card>
                
                {/* PAYMENT METHODS & PLAN */}
                <Card title="Payment Methods & Plan" className="lg:col-span-1 shadow-md">
                    <div className="mb-6">
                        <h3 className="font-semibold text-lg text-gray-800 mb-2">Saved Methods</h3>
                        <ul className="mb-4 space-y-2">
                            {dummyFee.savedMethods.map((m, i) => (
                                <li key={i} className="flex items-center space-x-2 text-sm text-gray-700">
                                    <input 
                                        type="radio" 
                                        name="method" 
                                        checked={selectedMethod === m.last4} 
                                        onChange={() => setSelectedMethod(m.last4)}
                                        className="form-radio text-indigo-600 focus:ring-indigo-500" 
                                    />
                                    <span>{m.type} ending in <span className="font-mono font-semibold">{m.last4}</span></span>
                                </li>
                            ))}
                        </ul>
                        <Button variant="secondary" onClick={() => setShowAddMethod(v => !v)} className="text-sm">
                            {showAddMethod ? "Cancel" : "+ Add New Method"}
                        </Button>
                        {showAddMethod && (
                            <form className="mt-4 space-y-3">
                                <input 
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                                    placeholder="Card/Account Number" 
                                />
                                <Button variant="primary" type="submit" className="w-full">Save Method</Button>
                            </form>
                        )}
                    </div>
                    <div className="border-t border-gray-200 pt-6 mt-6">
                        <h3 className="font-semibold text-lg text-gray-800 mb-2">Installment Plan</h3>
                        <div className="flex items-center gap-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                    className="bg-green-500 h-full rounded-full" 
                                    style={{ width: `${(dummyFee.plan.paid/dummyFee.plan.total)*100}%` }} 
                                />
                            </div>
                            <span className="text-sm font-medium text-gray-700 flex-shrink-0">
                                {dummyFee.plan.paid} of {dummyFee.plan.total} paid
                            </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                            Next installment due: <span className="text-indigo-600 font-semibold">{dummyFee.plan.nextDue}</span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* TRANSACTION JOURNAL */}
            <Card title="Transaction Journal" className="mb-10 shadow-md">
                <div className="flex flex-col md:flex-row gap-4 mb-4 items-center">
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        className="flex-grow w-full md:w-auto rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <select 
                        className="w-full md:w-auto rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                        value={historyFilter} 
                        onChange={e => setHistoryFilter(e.target.value)}
                    >
                        <option value="all">All time</option>
                        <option value="30">Last 30 days</option>
                        <option value="semester">This semester</option>
                    </select>
                </div>
                <Table
                    columns={[
                        { key: "date", label: "Date" },
                        { key: "amount", label: "Amount Paid" },
                        { key: "method", label: "Payment Method" },
                        { key: "status", label: "Status" },
                        { key: "receipt", label: "Receipt" },
                    ]}
                    data={dummyFee.transactions.map(t => ({
                        date: new Date(t.date).toLocaleDateString(),
                        amount: `$${t.amount}`,
                        method: t.method,
                        status: t.status,
                        receipt: <Button variant="secondary" className="text-indigo-600 hover:text-indigo-800 text-xs">Download</Button>,
                    }))}
                />
            </Card>

            {/* QUICK PAY MODAL (NEW FEATURE) */}
            {showPayModal && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300">
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform scale-100 transition-transform duration-300">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">Confirm Payment</h2>
                            <button onClick={() => setShowPayModal(false)} className="text-gray-400 hover:text-gray-600">
                                &times;
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-lg font-medium text-gray-700">Amount Due</h3>
                                <p className="text-4xl font-extrabold text-indigo-600 mt-1">
                                    ${dummyFee.balance.toLocaleString()}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-gray-700">Payment Method</h3>
                                <select 
                                    value={selectedMethod} 
                                    onChange={e => setSelectedMethod(e.target.value)} 
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm mt-1 focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    {dummyFee.savedMethods.map(m => (
                                        <option key={m.last4} value={m.last4}>{m.type} ending in {m.last4}</option>
                                    ))}
                                </select>
                            </div>
                            <Button variant="primary" className="w-full" onClick={handlePay} loading={paying}>
                                {paying ? "Processing..." : `Pay $${dummyFee.balance.toLocaleString()}`}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
