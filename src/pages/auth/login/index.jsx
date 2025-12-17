import { useNavigate } from "react-router-dom";
import { post } from "../../../api";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import InputField from "../../../components/ui/common/CustomInput";
import toast from "react-hot-toast";

const schema = z.object({
	email: z
		.string({
			required_error: "Email is required",
		})
		.email("please enter a valid email"),
	password: z
		.string({ required_error: "Password is required" })
		.min(6, "Password must be at least 6 characters"),
});

const Login = () => {
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			email: "karan@gmail.com",
			password: "Karan@123",
		},
	});
	const navigate = useNavigate();
	const [isLoading, setIsLoading] = useState(false);

	// const googleLogin = useGoogleLogin({
	// 	onSuccess: async (tokenResponse) => {
	// 		try {
	// 			setIsLoading(true);
	// 			const response = await post("/auth/google", {
	// 				token: tokenResponse.access_token,
	// 			});
	// 			// console.log(response.data)
	// 			await loginUser();
	// 			toast.success("Successfully logged in..");
	// 			navigate("/");
	// 		} catch (error) {
	// 			console.log("Login failed:", error);
	// 			toast.error(error.response.data.message || "Something went wrong..");
	// 		} finally {
	// 			setIsLoading(false);
	// 		}
	// 	},
	// 	onError: (error) => {
	// 		console.error("Google login failed:", error);
	// 	},
	// });

	const onSubmit = async (data) => {
		console.log(data, "data");

		try {
			setIsLoading(true);
			const response = await post("/auth/sign-in", data);
			// console.log(response.data)

			navigate("/");
		} catch (error) {
			console.log("Login failed:", error);
			toast.error(error.response.data.message || "Something went wrong..");
		} finally {
			setIsLoading(false);
		}
	};
	const onError = (error) => {
		console.log(error);
	};

	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
				<h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
					Login to Your Account
				</h2>

				<form onSubmit={handleSubmit(onSubmit, onError)}>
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

					<p className="text-sm text-gray-600 text-left pb-4">
						<a
							href="/forget-password"
							className="text-blue-600 hover:underline">
							Forget password
						</a>
					</p>
					<button
						type="submit"
						disabled={isLoading}
						className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition duration-300 disabled:opacity-50">
						{isLoading ? "Log in..." : "Login"}
					</button>
				</form>

				<button
					type="button"
					onClick={() =>
						(window.location.href = "http://localhost:3000/api/auth/google")
					}
					disabled={isLoading}
					className="w-full mt-2 bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition duration-300 disabled:opacity-50">
					{isLoading ? "Signing in..." : "Continue with Google"}
				</button>

				<p className="text-sm text-gray-600 text-center mt-6">
					Don't have an account?{" "}
					<a href="/signup" className="text-blue-600 hover:underline">
						Sign up
					</a>
				</p>
			</div>
		</div>
	);
};

export default Login;
