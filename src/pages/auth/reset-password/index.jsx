import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputField from "../../../components/ui/CustomInput";
import z from "zod";
import toast from "react-hot-toast";
import { post } from "../../../api";
import { useNavigate, useParams } from "react-router-dom";

const schema = z
	.object({
		newPassword: z
			.string({ required_error: "Password is required" })
			.min(6, "Password must be at least 6 characters"),
		confirmPassword: z
			.string({ required_error: "Password is required" })
			.min(6, "Password must be at least 6 characters"),
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});

const ResetPassword = () => {
    const navigate = useNavigate()
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			newPassword: "",
			confirmPassword: "",
		},
	});
    const params = useParams()
    console.log(params, "params")

	const onSubmit = async (data) => {
		console.log(data, "data");
		try {
			const response = await post(`/auth/reset-password/${params?.token}`, data);
			toast.success("Successfully reset password");
            navigate("/login")
		} catch (error) {
			toast.error(error.response.data.message || "Something went wrong..");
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
						id="newPassword"
						type="password"
						label="New Password"
						placeholder="Enter your New Password"
						register={register}
						errors={errors}
					/>
					<InputField
						id="confirmPassword"
						type="password"
						label="Confirm Password"
						placeholder="Enter your Confirm Password"
						register={register}
						errors={errors}
					/>

					<button
						type="submit"
						className="w-full bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition duration-300 disabled:opacity-50">
						Update Password
					</button>
				</form>
			</div>
		</div>
	);
};
export default ResetPassword;
