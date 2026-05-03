import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';
import api from '../services/api';
import Swal from 'sweetalert2';

export default function Dashboard() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const [balanceInfo, setBalanceInfo] = useState({ balance: 0, totalAdded: 0, totalWithdrawn: 0 });
    const [transactions, setTransactions] = useState([]);
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('add');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
        } else {
            fetchData();
        }
    }, [currentUser, navigate]);

    const fetchData = async () => {
        try {
            const [balanceRes, txRes] = await Promise.all([
                api.get('/transactions/balance'),
                api.get('/transactions')
            ]);
            setBalanceInfo(balanceRes.data);
            setTransactions(txRes.data);
        } catch (error) {
            console.error('Error fetching data', error);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    const handleTransaction = async (e) => {
        e.preventDefault();
        if (!amount || isNaN(amount) || amount <= 0) return;

        if(type === 'withdraw' && Number(amount) > balanceInfo.balance){
            Swal.fire({
                icon: 'error',
                title: 'Insufficient Balance',
                text: 'You do not have enough funds to make this withdrawal.',
                confirmButtonColor: '#8b5cf6'
            });
            return;
        }

        setLoading(true);
        try {
            await api.post('/transactions', { type, amount: Number(amount) });
            setAmount('');
            fetchData(); // refresh data
            
            Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: `Successfully ${type === 'add' ? 'added' : 'withdrawn'} $${amount}`,
                timer: 1500,
                showConfirmButton: false
            });
        } catch (error) {
            console.error('Transaction error', error);
            if (error.response?.status === 400 && error.response?.data?.message === 'Insufficient balance') {
                Swal.fire({
                    icon: 'error',
                    title: 'Insufficient Balance',
                    text: 'You do not have enough funds to make this withdrawal.',
                    confirmButtonColor: '#8b5cf6'
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Transaction Failed',
                    text: error.response?.data?.message || 'Something went wrong.',
                    confirmButtonColor: '#8b5cf6'
                });
            }
        } finally {
            setLoading(false);
        }
    };

    if (!currentUser) return null;

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
            {/* Navbar */}
            <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-full flex items-center justify-center shadow-md">
                        <FiDollarSign className="text-white text-xl" />
                    </div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-purple-600">Finance Tracker</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <img src={currentUser.photoURL} alt="Profile" className="w-10 h-10 rounded-full border-2 border-purple-200" referrerPolicy="no-referrer" />
                        <span className="font-semibold hidden sm:block text-gray-700">{currentUser.displayName}</span>
                    </div>
                    <button onClick={handleLogout} className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-xl transition-colors font-medium">
                        <FiLogOut /> <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-4 py-8">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-500 z-0"></div>
                        <div className="relative z-10 flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-1">Total Balance</p>
                                <h2 className="text-4xl font-extrabold text-gray-800">${balanceInfo.balance.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
                            </div>
                            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                                <FiDollarSign />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-50 rounded-full group-hover:scale-150 transition-transform duration-500 z-0"></div>
                        <div className="relative z-10 flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-1">Total Added</p>
                                <h2 className="text-3xl font-bold text-green-600">+${balanceInfo.totalAdded.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
                            </div>
                            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                                <FiTrendingUp />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-red-50 rounded-full group-hover:scale-150 transition-transform duration-500 z-0"></div>
                        <div className="relative z-10 flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-1">Total Withdrawn</p>
                                <h2 className="text-3xl font-bold text-red-500">-${balanceInfo.totalWithdrawn.toLocaleString(undefined, {minimumFractionDigits: 2})}</h2>
                            </div>
                            <div className="w-14 h-14 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center text-2xl shadow-inner">
                                <FiTrendingDown />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Add Transaction Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-28">
                            <h3 className="text-xl font-bold text-gray-800 mb-6">New Transaction</h3>
                            <form onSubmit={handleTransaction} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-2">Amount ($)</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <span className="text-gray-400 font-bold">$</span>
                                        </div>
                                        <input 
                                            type="number" 
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none text-lg font-semibold text-gray-700"
                                            placeholder="0.00"
                                            min="0.01"
                                            step="0.01"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-2">Type</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button 
                                            type="button"
                                            onClick={() => setType('add')}
                                            className={`py-3 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all ${type === 'add' ? 'bg-green-500 text-white shadow-lg shadow-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                        >
                                            <FiTrendingUp /> Add
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={() => setType('withdraw')}
                                            className={`py-3 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all ${type === 'withdraw' ? 'bg-red-500 text-white shadow-lg shadow-red-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                        >
                                            <FiTrendingDown /> Withdraw
                                        </button>
                                    </div>
                                </div>
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 transform hover:-translate-y-1"
                                >
                                    {loading ? 'Processing...' : 'Submit Transaction'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Transaction List */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-gray-800">Recent Transactions</h3>
                                <span className="text-sm font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{transactions.length} total</span>
                            </div>
                            
                            {transactions.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                        <FiDollarSign className="text-3xl text-gray-300" />
                                    </div>
                                    <p className="text-lg">No transactions yet.</p>
                                    <p className="text-sm mt-1">Add your first transaction to get started.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {transactions.map((tx) => (
                                        <div key={tx._id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors border border-transparent hover:border-gray-100">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-sm ${tx.type === 'add' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                                                    {tx.type === 'add' ? <FiTrendingUp /> : <FiTrendingDown />}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-800 capitalize">{tx.type === 'add' ? 'Added Funds' : 'Withdrawn Funds'}</p>
                                                    <p className="text-sm text-gray-500">{new Date(tx.createdAt).toLocaleDateString()} at {new Date(tx.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                                </div>
                                            </div>
                                            <div className={`text-xl font-extrabold ${tx.type === 'add' ? 'text-green-600' : 'text-gray-800'}`}>
                                                {tx.type === 'add' ? '+' : '-'}${tx.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
