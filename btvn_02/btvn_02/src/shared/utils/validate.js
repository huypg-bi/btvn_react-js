export function validateForm(form) {
    const errors = {};

    if (!form.name.trim()) {
        errors.name = "Tên không được để trống";
    }

    if (!form.email.includes("@")) {
        errors.email = "Email không hợp lệ";
    }

    const age = Number(form.age)
    if (age < 18 && age > 99) {
        errors.age = "Tuổi không hợp lệ";
    }

    return errors;
}