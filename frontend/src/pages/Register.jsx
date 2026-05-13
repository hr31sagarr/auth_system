import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });




    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };




    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:4000/api/auth/register",
                formData
            );

            console.log(response.data);

            alert("User Registered Successfully");

        } catch (error) {

            console.log(error);

        }

    };




    return (

        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl">

                <h1 className="text-4xl font-bold text-white text-center mb-2">
                    Create Account
                </h1>

                <p className="text-gray-300 text-center mb-8">
                    Register to continue
                </p>




                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >




                    <div>

                        <label className="text-gray-200 text-sm block mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />

                    </div>





                    <div>

                        <label className="text-gray-200 text-sm block mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />

                    </div>






                    <div>

                        <label className="text-gray-200 text-sm block mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />

                    </div>






                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition duration-300 shadow-lg hover:shadow-blue-500/50"
                    >
                        Register
                    </button>

                </form>





                <p className="text-center text-gray-400 text-sm mt-6">
                    Already have an account?
                    <Link
                        to="/login"
                        className="text-blue-400 hover:underline ml-1"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>

    );

};

export default Register;