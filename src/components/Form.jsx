import { useState } from "react";

function Form({onAddItems}) {
    const [quantity, setQuantity]=useState(1)
    const [description, setDescription]=useState("")

    function handleQuantityChange(e){
        setQuantity(e.target.value)
    }

    function handleSubmit (e){
        e.preventDefault()
        if(!description) return

        const newItem ={
            description, quantity, packed: false, id:Date.now()
        }

        onAddItems(newItem)

        console.log(newItem)

        setDescription("")
        setQuantity(1)
    }

    return (
      <form className="add-form" onSubmit={handleSubmit}>
        <h3>What do you need for your trip</h3>

        <div className="form-row">
          <select value={quantity} onChange={handleQuantityChange}>
            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
              <option value={num} key={num}>
                {num}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Enter an item..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button>Add</button>
        </div>
      </form>
    );
}

export default Form
