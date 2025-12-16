import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import InputField from "../../../components/ui/CustomInput";
import { useState } from "react";
import { post } from "../../../api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const schema = z.object({
	email: z
		.string({
			required_error: "Email is required",
		})
		.email("please enter a valid email"),
});

const ForgetPassword = () => {
	const [isLoading, setIsLoading] = useState(false);
	const [isSentToken, setIsSentToken] = useState(false);
	const navigate = useNavigate();
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			email: "",
		},
	});

	const onSubmit = async (data) => {
		try {
			setIsLoading(true);
			const response = await post("/auth/forget-password", data);
			toast.success("Successfully logged in..");
			setIsSentToken(true);
			// navigate("/home");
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
					Forget Password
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
					{!isSentToken && (
						<button
							type="submit"
							className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition duration-300 disabled:opacity-50"
							disabled={isLoading}>
							{isLoading ? "Verifying..." : "Verify"}
						</button>
					)}

					{isSentToken && (
						<p className="text-sm text-green-600 text-center mt-6">
							Verify your email
						</p>
					)}
				</form>
				<p className="text-sm text-gray-600 text-center mt-6">
					You remembered?, Ohh gosh.., Go back!{" "}
					<a href="/login" className="text-blue-600 hover:underline">
						Login
					</a>
				</p>
			</div>
		</div>
	);
};

export default ForgetPassword;
