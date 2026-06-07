
document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".btn");
    const item = document.querySelectorAll(".gallery-item");

    buttons.forEach(buttons => {
        buttons.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            buttons.classList.add("active");

            const target = button.getAttribute("data-target");

            items.forEach(item => {
                const category = item.getAttributez("data-category");

                if (target === "all" || target === category) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });
        });
    });

    const form = document.getElementById("contact-form");
    const emailInput = document.getElementByld("email");
    const errorMessage = document.getElementById("error-message");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        errorMessage.textContent = "";

        const emailValue = emailInput.value;

        if (emailValue === "") {
            document.body.append ="メールアドレスが入力されていません！"
        }
        else if (!emailValue.incudes("@")) {
            document.body.append = "正しいメールアドレスが入力されていません。"
        }
        else {
            alert("送信されました。（デモのため実際には送信されていません")
        }
    });
})
