import { Injectable } from '@angular/core';
import { Guide } from '../interfaces/guide';
import { Manual } from '../interfaces/manual';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  /** =========================
   *   PRIMEROS AUXILIOS
   * ========================= */
  firstAidData: Guide[] = [
    {
      title: "RCP (Reanimación Cardiopulmonar)",
      description: "Procedimiento de emergencia para salvar vidas.",
      whatToDo: [
        "Verifica la conciencia y la respiración.",
        "Pide ayuda y Llama al 113.",
        "Inicia compresiones torácicas firmes y rápidas.",
        "Proporciona respiraciones de rescate si estás entrenado."
      ],
      whatNotToDo: [
        "No te detengas a menos que la persona recupere la conciencia.",
        "No muevas a la persona si hay sospecha de lesión en la columna."
      ],
      whenToCall: "Llama inmediatamente si la persona no responde, no respira o solo jadea.",
      videoLink: "RCP"
    },
    {
      title: "Quemaduras",
      description: "Tratamiento inicial para lesiones por calor.",
      whatToDo: [
        "Enfría con agua fría.",
        "Cubre la quemadura con una gasa estéril.",
        "Busca atención médica para quemaduras graves."
      ],
      whatNotToDo: [
        "No uses hielo ni pomadas.",
        "No rompas las ampollas."
      ],
      whenToCall: "Llama al 112 si es grave o afecta cara, manos o genitales.",
      videoLink: "Quemaduras"
    }
  ];

  /** =========================
   *      DESASTRES
   * ========================= */
  disasterData: Guide[] = [
    {
      title: "Terremotos",
      description: "Sacudidas violentas de la tierra.",
      whatToDo: [
        "Agáchate, cúbrete y agárrate.",
        "Aléjate de ventanas.",
        "Prepara un kit de emergencia."
      ],
      whatNotToDo: [
        "No corras hacia afuera.",
        "No uses ascensores."
      ],
      whenToCall: "Llama al 112 si hay atrapados o fugas de gas."
    }
  ];

  /** =========================
   *      BRIGADA
   * ========================= */
  brigadeData: Guide[] = [
    {
      title: "Uso del Extintor (P.A.S)",
      description: "Método universal para operar un extintor.",
      whatToDo: [
        "Evalúa la situación.",
        "Apunta a la base del fuego.",
        "Aprieta y mueve de lado a lado."
      ],
      whatNotToDo: [
        "No te pongas entre el fuego y la salida.",
        "No uses agua en fuegos eléctricos."
      ],
      whenToCall: "Llama al 112 si el fuego es grande o hay humo denso."
    }
  ];

  /** =========================
   *      MANUALES
   * ========================= */
  manualsContent: Record<string, Manual> = {
    user: {
      title: "Manual de Usuario",
      summary: "Guía completa para usar la plataforma.",
      content: `
        <h3>Bienvenido</h3>
        <p>Esta herramienta te ayuda a actuar ante emergencias...</p>
      `
    },
    technical: {
      title: "Manual Técnico",
      summary: "Documentación técnica del sistema.",
      content: `
        <h3>Arquitectura</h3>
        <p>La aplicación está desarrollada en HTML, CSS y JavaScript.</p>
      `
    }
  };

  constructor() {}
}
