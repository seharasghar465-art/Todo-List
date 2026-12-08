import React, { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const submit = (e) => {
    e.preventDefault();
    setText("");
    const copyList = [...list];
    copyList.push({ text });
    setList(copyList);
  };
  const deleteNode = (idx) => {
    const copyList = [...list];
    copyList.splice(idx, 1);
    setList(copyList);
  };
  return (
    <div className="w-full h-screen bg-[#212121] flex items-center justify-center">
      <div className="p-4 bg-white rounded-2xl w-[50%]">
        <form
          onSubmit={(e) => {
            submit(e);
          }}
          action=""
          className="w-full flex gap-2 items-center justify-center"
        >
          <input
            className="flex-1 h-[40px] outline-0 px-2 rounded-md border border-black "
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
          <button className="bg-[#212121] text-white w-[150px] h-[40px] rounded-md cursor-pointer font-bold text-md py-2">
            Add
          </button>
        </form>
        {list.map((val, idx) => {
          return (
            <div
              key={idx}
              className="w-full flex gap-5 mt-5 items-center bg-[#212121] text-white p-4 rounded-xl"
            >
              <p className="flex-1 text-md font-normle">{val.text}</p>
              <button
                onClick={() => {
                  deleteNode(idx);
                }}
                className="bg-red-600 text-white w-[150px] h-[40px] rounded-md cursor-pointer font-bold text-md py-2"
              >
                delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
