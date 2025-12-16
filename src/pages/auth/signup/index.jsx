import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { post } from "../../../api";
import { useNavigate } from "react-router-dom";
import InputField from "../../../components/ui/CustomInput";
import toast from "react-hot-toast";

const schema = z.object({
	name: z.string({ required_error: "Name is required" }),
	email: z
		.string({ required_error: "Email is required" })
		.email("Please enter a valid email"),
	password: z
		.string({ required_error: "Password is required" })
		.min(6, "Password must be at least 6 characters"),
});

const Signup = () => {
	const navigate = useNavigate();
	const [isLoading, setIsLoading] = useState(false);

	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
		},
	});

	const onSubmit = async (data) => {
		console.log(data, "data");
		try {
			setIsLoading(true);
			const response = await post("/auth/sign-up", data);
      toast.success("Successfully Sign up..")
			navigate("/login");
		} catch (error) {
			console.log("Login failed:", error);
      toast.error(error.response.data.message || "Something went wrong..")
		} finally {
			setIsLoading(false);
		}
	};

	const onError = (error) => {
		console.log(error);
	};

	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="w-full  bg-white rounded-2xl shadow-lg p-8">
				<h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
					Create an Account
				</h2>
				<form onSubmit={handleSubmit(onSubmit, onError)}>
					<InputField
						id="name"
						type="text"
						label="Name"
						placeholder="Enter your name"
						register={register}
						errors={errors}
					/>
					<InputField
						id="email"
						type="email"
						label="Email"
						placeholder="Enter your email"
						register={register}
						errors={errors}
					/>

					<InputField
						id="password"
						type="password"
						label="Password"
						placeholder="Enter your password"
						register={register}
						errors={errors}
					/>
					<button
						type="submit"
						disabled={isLoading}
						className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition duration-300 disabled:opacity-50">
						{isLoading ? "Sign up..." : "Sign up"}
					</button>
				</form>

				<p className="text-sm text-gray-600 text-center mt-6">
					Already have an account?{" "}
					<a href="/login" className="text-blue-600 hover:underline">
						Log in
					</a>
				</p>
			</div>
		</div>
	);
};

export default Signup;
