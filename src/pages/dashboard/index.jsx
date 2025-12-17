import { ChevronDown } from "lucide-react";
import { Modal } from "../../components/ui/common/Modal";
import { InputBox } from "../../components/ui/dashboard/InputBox";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllTemplates } from "../../features/template/templateThunk";

const DashboardPage = () => {
	const dispatch = useDispatch();

	const [inputBoxes, setInputBoxes] = useState([{ id: 1 }]);
	const [selectedOption, setSelectedOption] = useState("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const {templates} = useSelector((state) => state.templates)

  console.log(templates, "templates")

	const selectOptions = [
		{ value: "option1", label: "Option 1", action: "Action 1" },
		{ value: "option2", label: "Option 2", action: "Action 2" },
		{ value: "option3", label: "Option 3", action: "Action 3" },
	];

	useEffect(() => {
		const fetchData = async () => {
			try {
				await dispatch(getAllTemplates());
			} catch {
				console.log("working...");
			}
		};
		fetchData();
	}, []);

	const addInputBox = () => {
		setInputBoxes([...inputBoxes, { id: Date.now() }]);
	};

	const removeInputBox = (id) => {
		setInputBoxes(inputBoxes.filter((box) => box.id !== id));
	};

	const handleOptionAction = (option) => {
		setSelectedOption(option.value);
		setIsModalOpen(true);
		setIsDropdownOpen(false);
	};

	const handleModalSubmit = () => {
		console.log("Modal submitted for:", selectedOption);
		setIsModalOpen(false);
	};

	return (
		<div className="p-6 max-w-5xl mx-auto">
			<div className="mb-8">
				<h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
				<p className="text-sm text-gray-600">
					Manage your data and configurations
				</p>
			</div>

			<div className="mb-6">
				<label className="block text-sm font-medium text-gray-700 mb-2">
					Select Action
				</label>
				<div className="relative">
					<button
						onClick={() => setIsDropdownOpen(!isDropdownOpen)}
						className="w-full max-w-md px-4 py-3 text-left bg-white border border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all flex items-center justify-between">
						<span className="text-sm text-gray-700">
							{selectedOption
								? selectOptions.find((o) => o.value === selectedOption)?.label
								: "Choose an option..."}
						</span>
						<ChevronDown
							className={`w-4 h-4 text-gray-500 transition-transform ${
								isDropdownOpen ? "rotate-180" : ""
							}`}
						/>
					</button>

					{isDropdownOpen && (
						<div className="absolute z-10 w-full max-w-md mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
							{selectOptions.map((option) => (
								<div
									key={option.value}
									className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
									<span className="text-sm text-gray-700">{option.label}</span>
									<button
										onClick={() => handleOptionAction(option)}
										className="px-3 py-1.5 text-xs font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 transition-colors">
										{option.action}
									</button>
								</div>
							))}
						</div>
					)}
				</div>
			</div>

			<div className="space-y-4">
				{inputBoxes.map((box, index) => (
					<InputBox
						key={box.id}
						index={index}
						onRemove={() => removeInputBox(box.id)}
						onAdd={addInputBox}
						showAdd={index === inputBoxes.length - 1}
						isOnlyOne={inputBoxes.length === 1}
					/>
				))}
			</div>

			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleModalSubmit}
				title="Confirm Action"
				submitText="Confirm">
				<p className="text-sm text-gray-600">
					You selected:{" "}
					<span className="font-semibold text-gray-900">{selectedOption}</span>
				</p>
				<p className="text-sm text-gray-600 mt-2">
					Are you sure you want to proceed with this action?
				</p>
			</Modal>
		</div>
	);
};

export default DashboardPage;
