import { Loader } from "../components/utils/Loader";
import { useEffect, useState } from "react";

export default function EmRecharge() {
    const [loading, setLoading] = useState(true);
    const [mobile, setMobile] = useState("");
    const [amount, setAmount] = useState<number | "">("");
    const [submitting, setSubmitting] = useState(false);

    // individual field errors
    const [mobileError, setMobileError] = useState<string | null>(null);
    const [amountError, setAmountError] = useState<string | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const onlyDigits = e.target.value.replace(/\D/g, "");
        setMobile(onlyDigits);
        setMobileError(null); // clear error while typing
    };

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        if (/^\d*(\.\d{0,2})?$/.test(val)) {
            setAmount(val === "" ? "" : parseFloat(val));
            setAmountError(null);
        }
    };

    const profit = amount && amount >= 10 ? +(amount * 0.09).toFixed(2) : 0;
    const toPay = amount && amount >= 10 ? +(amount - profit).toFixed(2) : 0;

    const validate = () => {
        let valid = true;

        if (mobile.length !== 10) {
            setMobileError("Enter a valid 10-digit mobile number");
            valid = false;
        }

        if (!amount || amount <= 0) {
            setAmountError("Enter a valid plan amount");
            valid = false;
        } else if (amount < 10) {
            setAmountError("Minimum amount is 10.00");
            valid = false;
        }

        return valid;
    };

    const handleSubmit = async () => {
        if (!validate()) return;
        setSubmitting(true);
        try {
            await new Promise((res) => setTimeout(res, 1500));
            alert(`Payment gateway triggered for mobile : ${mobile}, $${toPay} `);
        } catch (err) {
            alert("Something went wrong. Try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="relative h-full flex flex-col p-2 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-900 dark:text-gray-100">
            {loading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <Loader size="lg" variant="inline" />
                </div>
            )}

            {/* Header */}
            <div className="mb-6 border-b">
                <h2 className="text-2xl font-bold text-[#d2344a] tracking-wide">
                    EPay Recharge
                </h2>
            </div>

            {/* Main Content */}
            <div
                className={`flex flex-col gap-6 flex-1 ${loading ? "pointer-events-none opacity-60" : ""
                    }`}
            >
                <div className="bg-white flex-1 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 w-full h-full flex flex-col justify-between">
                    <div className="w-full bg-white dark:bg-gray-900 rounded-lg p-2">
                        {/* Logo */}
                        <div className="flex justify-center mb-4">
                            <img
                                src="src/assets/images/lyca-mobile.png"
                                alt="Lyca Mobile"
                                className="max-h-10 object-contain"
                            />
                        </div>

                        {/* Form Section */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            {/* Mobile Number */}
                            <div>
                                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                                    Mobile Number
                                </h2>
                                <input
                                    type="tel"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    value={mobile}
                                    maxLength={10}
                                    onChange={handleMobileChange}
                                    placeholder="Enter your SIM card number"
                                    className="w-full rounded-md border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                                {mobileError && (
                                    <p className="text-xs text-red-500 mt-1">{mobileError}</p>
                                )}
                            </div>

                            {/* Plan Amount */}
                            <div>
                                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                                    Plan Amount <span className="text-red-500">*</span>
                                </h2>
                                <input
                                    type="text"
                                    value={amount === "" ? "" : amount}
                                    onChange={handleAmountChange}
                                    className="w-full rounded-md border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                                {amountError && (
                                    <p className="text-xs text-red-500 mt-1">{amountError}</p>
                                )}
                            </div>

                            {/* Profit */}
                            <div className="mt-5 text-center">
                                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Profit :{" "}
                                    <span className="text-green-600 font-bold">
                                        ${profit.toFixed(2)}
                                    </span>
                                </h2>
                            </div>

                            {/* Amount To Pay */}
                            <div className="mt-5 text-center">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Amount To Pay :{" "}
                                    <span className="text-red-600 font-bold">
                                        ${toPay.toFixed(2)}
                                    </span>
                                </span>
                                <input type="hidden" defaultValue={0} />
                            </div>

                            {/* Buttons */}
                            <div className="mt-4 flex gap-4 md:col-span-4 w-2/4 justify-center">
                                <button
                                    type="button"
                                    disabled={submitting}
                                    onClick={handleSubmit}
                                    className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-md transition font-semibold w-100"
                                >
                                    {submitting ? "Processing..." : "Recharge"}
                                </button>

                                <button
                                    type="reset"
                                    onClick={() => {
                                        setMobile("");
                                        setAmount("");
                                        setMobileError(null);
                                        setAmountError(null);
                                    }}
                                    className="px-5 py-2 rounded-lg bg-gray-400 hover:bg-gray-500 text-white shadow-md transition font-semibold w-100"
                                > Reset </button>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 bottom">
                        <h2 className="text-green-700 font-bold underline text-sm mb-2">
                            ATTENTION CA Retailers </h2>
                        <p className="text-green-700 text-sm"> All the California dealer must collect MTS tax and 911 surcharge from customers. </p>
                        <p className="text-green-700 text-sm mt-2"> Please click below link to get more information about MTS permit: </p>
                        <p className="text-green-700 text-sm mt-2">
                            <a href="#" className="text-green-700 text-sm mt-2" > www.cdtfa.ca.gov/industry/seller-servicesupplier.htm#Sellers </a>
                        </p> <p className="text-green-700 font-bold text-sm mt-2"> Click here to Apply MTS permit if you don’t have one yet: </p>
                        <p className="text-green-700 text-sm mt-2"> <a href="#" className="text-green-700 text-sm mt-2" >onlineservices.cdtfa.ca.gov/Directory/ </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>);
}