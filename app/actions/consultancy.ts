"use server";

export async function submitConsultancyForm(formData: FormData) {
  const data = {
    name: formData.get("fullName"),
    email: formData.get("email"),
    service: formData.get("service"),
    message: formData.get("message"),
  };

  // Simulate a delay for premium feel
  await new Promise((res) => setTimeout(res, 1000));
  
  console.log("Strategic Inquiry Received:", data);
  return { success: true };
}