import { useState } from "react"

// Important Learning:
// 1. Props Destructuring 
// function Button(props) => props.text, props color
// function Button({text, color}) => text, color
// 2. Conditional Class Names
// className={`base-class ${condition ? 'class-if-true' : 'class-if-false'}`}
// 3. Disabled State Handling
// disabled={disabled} and applying styles based on the disabled state

function Button({ text, color, size, onClick, disabled }) {
    const colorClasses = {
        primary: 'bg-blue-500 text-white',
        secondary: 'bg-gray-500 text-white',
        danger: 'bg-red-500 text-white',
        success: 'bg-green-500 text-white',
    }

    return (
        <button
            className={`rounded-lg
            ${size === 'small' ? 'text-sm px-4 py-1' : 'px-4 py-2'}
            ${size === 'large' ? 'text-lg px-6 py-2' : ''}
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            ${colorClasses[color] || 'bg-gray-300 text-black'}
            `}
            onClick={onClick}
            disabled={disabled}
        >
            {text}
        </button>
    )
}

function BasicProps() {
    const [count, setCount] = useState(0);
    return (
        <section className="p-8 rounded-xl bg-white">
            <h2 className="text-3xl font-bold mb-4">Basic Props</h2>
            <p className="text-lg mb-4">Basic props are the most common way to pass data from a parent component to a child component. They are defined as attributes on the child component and can be accessed within the child component using the props object.</p>
            <div className="space-x-4">
                <h3 className="mb-2">Different Colors {count}</h3>
                <div className="flex flex-wrap gap-3">
                    <Button text="Primary" color="primary" onClick={() => alert('Primary Button Clicked')} />
                    <Button text="Secondary" color="secondary" onClick={() => setCount(count + 1)} />
                    <Button text="Danger" color="danger" onClick={() => setCount(count + 1)} />
                </div>
            </div>
        </section>
    )
}

export default BasicProps;