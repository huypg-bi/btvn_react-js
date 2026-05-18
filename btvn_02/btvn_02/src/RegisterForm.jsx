import { validateForm } from "./shared/utils/validate.js";
import { useState } from "react";

export default function RegisterForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: "",
    })

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const validateErrors = validateForm(form);

        if (!Object.keys.length > 0) {
            setErrors(validateErrors);
            setSuccess("");
        } else {
            setErrors({});
            setSuccess("Đăng ký thành công");
            setForm({ name: "", email: "", age: "" });
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
            {errors.name && <p>{errors.name}</p>}

            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
            {errors.email && <p>{errors.email}</p>}

            <input name="age" value={form.age} onChange={handleChange} placeholder="Age" />
            {errors.age && <p>{errors.age}</p>}

            <button type="submit">Submit</button>

            {success && <p>{success}</p>}
        </form>

    )
}
