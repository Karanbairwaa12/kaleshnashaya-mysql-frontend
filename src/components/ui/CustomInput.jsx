const InputField = ({
	id,
	type = "text",
	label,
	register,
	errors,
	placeholder = "",
	...rest
}) => {
	return (
		<div className="mb-4">
			{label && (
				<label
					htmlFor={id}
					className="block mb-1 font-medium text-black text-left">
					{label}
				</label>
			)}

			<input
				id={id}
				type={type}
				{...register(id)}
				placeholder={placeholder}
				{...rest}
				className={`w-full px-3 py-2 border rounded text-black ${
					errors?.[id] ? "border-red-500" : "border-gray-300"
				}`}
			/>

			{errors?.[id] && (
				<p className="text-red-500 text-sm mt-1">{errors?.[id].message}</p>
			)}
		</div>
	);
};

export default InputField;
