import "./StyleFormLoan.css";
export default function ModelForm({ isVisible, errorMsg = null }) {
  if (isVisible) {
    return (
      <div id="model">
        <div id="model-content">
          <h1 style={{color: errorMsg ? "red" : "green"}}>
            {errorMsg != null
              ? errorMsg
              : "The Form Has Been Submited SuccessFully"}
          </h1>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}
