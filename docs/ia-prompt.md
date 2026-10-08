# Prompt realizado a la IA - LifeOS

## 1. Primer prompt

Después de pasarle los 3 archivos, le escribí este prompt a Gemini:

```markdown
Actúa como consultor de proyectos software. Revisa estos tres documentos: briefing.md, viabilidad.md e incertidumbre.md. Identifica información ambigua, objetivos mal definidos, restricciones no contempladas, riesgos y preguntas quedeberíamos realizar antes de iniciar el desarrollo, preguntas mal hechas y frases mal desarrolladas que no se terminen de entender correctamente. No propongas soluciones todavía.
```

## 2. Segundo prompt

Después de pasarle el archivo necesidades_funcionalidades, le escribí este prompt a ChatGPT:

```markdown
A partir exclusivamente de las funcionalidades validadas de nuestro proyecto LifeOS: 

Las necesidades y funcionalidades están en el documento necesidades_funcionalidades.md 

Crea historias de usuario siguiendo esta estructura: 

Como [tipo de usuario], 
quiero [acción], 
para [valor que obtengo]. 

Para cada historia: 

* utiliza lenguaje comprensible para el usuario; 
* evita describir tecnología o implementación; 
* asegúrate de que aporta valor; 
* indica si consideras que es demasiado grande y podría dividirse; 
* propone entre 3 y 5 criterios de aceptación verificables. 

No inventes funcionalidades nuevas.
```
