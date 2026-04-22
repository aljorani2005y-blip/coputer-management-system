import tkinter as tk
from tkinter import messagebox

def عرض_الرسالة():
    messagebox.showinfo("ترحيب", "أهلاً بك في التطبيق!")

# إنشاء النافذة الرئيسية
app = tk.Tk()
app.title("نظامي")
app.geometry("400x300")

# إضافة زر
زر = tk.Button(app, text="اضغط هنا", command=عرض_الرسالة)
زر.pack(pady=50)

# تشغيل التطبيق
app.mainloop()