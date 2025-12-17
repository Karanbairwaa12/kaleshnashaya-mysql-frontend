import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export const InputBox = ({ index, onRemove, showAdd, onAdd, isOnlyOne }) => {
  const [email, setEmail] = useState('');
  const [otherInput, setOtherInput] = useState('');

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Input Set {index + 1}</h3>
        <div className="flex space-x-2">
          {showAdd && (
            <button
              onClick={onAdd}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Add new input set"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
          {!isOnlyOne && (
            <button
              onClick={onRemove}
              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Remove this input set"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Additional Field
          </label>
          <input
            type="text"
            value={otherInput}
            onChange={(e) => setOtherInput(e.target.value)}
            placeholder="Enter additional information"
            className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>
    </div>
  );
};