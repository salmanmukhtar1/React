import { useState, useEffect } from "react";

interface Person {
  name: string;
  age: number;
  email: string;
}

const person: Person = {
  name: "Tom",
  age: 25,
  email: "tom@example.com",
};

const UserList: React.FC = () => {
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);

  useEffect(() => {
    console.log(`Width or Height changed: ${width}x${height}`);
  }, [width, height]);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 max-w-lg mx-auto space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => setWidth(width + 10)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Increase Width ({width})
        </button>
        <button
          onClick={() => setHeight(height + 10)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg"
        >
          Increase Height ({height})
        </button>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-1 text-slate-700">
        <p><strong>Name:</strong> {person.name}</p>
        <p><strong>Age:</strong> {person.age}</p>
        <p><strong>Email:</strong> {person.email}</p>
      </div>
    </div>
  );
};

export default UserList;
