function Button({label}) {
    return (
        <button className="bg-transparent border border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white px-7 py-3 rounded-full">
            {label}
        </button>
    )
}


export default Button