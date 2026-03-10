import { useState } from "react";
import ModelForm from "./ModelForm";
import "./StyleFormLoan.css";

export default function FormLoan() {
    const [errorMsg, setErrorMsg] = useState(null)
    const [showModel, setShowModel] = useState(false)
    const [inputsForm, setInputsForm] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salaryRang: "",
  });
  const {age, phoneNumber} = inputsForm;
  function handelSubmitBtn(e) {
    e.preventDefault();
    setErrorMsg(null)
    if(age<18 || age>100)
        {
            setErrorMsg('The age has not allowed')
        }else if(phoneNumber.length > 12 || phoneNumber.length < 10)
            {
                setErrorMsg("The phone number is incorrect")
            }
            setShowModel(true)
  }
  const btnIsDisabled =
    inputsForm.name === "" ||
    inputsForm.phoneNumber === "" ||
    inputsForm.age === "";

    function handelSubmitDiv()
    {
        if(showModel)
        {
          setShowModel(false);
        }
    }
   
  return (
    <div className="flex" onClick={handelSubmitDiv}>
      <form className="flex">
        <h1>Requesting a Loan</h1>
        <hr />
        <label>Name: </label>
        <input
          type="text"
          value={inputsForm.name}
          onChange={(e) => {
            setInputsForm({ ...inputsForm, name: e.target.value });
          }}
        />

        <label>Phone Number: </label>
        <input
          type="number"
          value={inputsForm.phoneNumber}
          onChange={(e) => {
            setInputsForm({ ...inputsForm, phoneNumber: e.target.value });
          }}
        />

        <label>Age: </label>
        <input
          type="number"
          value={inputsForm.age}
          onChange={(e) => {
            setInputsForm({ ...inputsForm, age: e.target.value });
          }}
        />

        <label>Are You Employee ? </label>
        <input
          type="checkbox"
          checked={inputsForm.isEmployee}
          onChange={(e) => {
            setInputsForm({ ...inputsForm, isEmployee: e.target.checked });
          }}
        />

        <label>Salary: </label>
        <select
          value={inputsForm.salaryRang}
          onChange={(e) => {
            setInputsForm({ ...inputsForm, salaryRang: e.target.value });
          }}
        >
          <option>Less Than 500$</option>
          <option>between 500$ and 2000$ </option>
          <option>Above 2000$</option>
        </select>
        <button
          className={btnIsDisabled? "disabled" : ""}
          disabled={btnIsDisabled}
          onClick={handelSubmitBtn}
        >
          Submit
        </button>
      </form>
      <ModelForm  errorMsg={errorMsg} isVisible={showModel}/>
    </div>
  );
}
