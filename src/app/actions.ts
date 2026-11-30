"use server";

import type { ActionState } from "@/lib/form-state";
import { subjects } from "@/lib/site";

function read(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitContact(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const errors: Record<string, string> = {};
  const lastName = read(formData, "lastName");
  const firstName = read(formData, "firstName");
  const email = read(formData, "email");
  const subject = read(formData, "subject");
  const role = read(formData, "role");
  const message = read(formData, "message");
  const consent = formData.get("consent");

  if (lastName.length < 2) errors.lastName = "Indiquez votre nom.";
  if (firstName.length < 2) errors.firstName = "Indiquez votre prénom.";
  if (!isEmail(email)) errors.email = "Indiquez un e-mail professionnel valide.";
  if (!role) errors.role = "Précisez votre activité.";
  if (!subjects.some((s) => s.value === subject)) errors.subject = "Choisissez le sujet de votre demande.";
  if (message.length < 12) errors.message = "Décrivez votre demande en quelques mots.";
  if (consent !== "on") {
    errors.consent = "Cochez la case pour être recontacté.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Certains champs sont à compléter.",
      errors,
    };
  }

  return {
    status: "success",
    message:
      "Demande validée. Elle sera transmise à l’équipe dès que la messagerie sera branchée.",
    errors: {},
  };
}

export async function submitNewsletter(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const errors: Record<string, string> = {};
  const email = read(formData, "email");
  if (!isEmail(email)) errors.email = "Indiquez un e-mail valide.";
  if (formData.get("consent") !== "on") {
    errors.consent = "L’inscription demande votre accord.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Vérifiez l’e-mail et la case d’accord.",
      errors,
    };
  }

  return {
    status: "success",
    message: "Adresse validée. L’inscription sera activée avec l’outil d’envoi.",
    errors: {},
  };
}
