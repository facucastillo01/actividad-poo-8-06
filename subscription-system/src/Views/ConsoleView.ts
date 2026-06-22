// src/Views/ConsoleView.ts
// Responsabilidad única (MVC View): presentar datos al usuario por consola

export class ConsoleView {
  static separator(char = '═', length = 60): void {
    console.log(char.repeat(length));
  }

  static title(text: string): void {
    this.separator();
    console.log(`  ${text.toUpperCase()}`);
    this.separator();
  }

  static section(text: string): void {
    console.log(`\n${'─'.repeat(60)}`);
    console.log(`  ${text}`);
    console.log('─'.repeat(60));
  }

  static success(message: string): void {
    console.log(`✅ ${message}`);
  }

  static error(message: string): void {
    console.log(`❌ ${message}`);
  }

  static info(message: string): void {
    console.log(`ℹ️  ${message}`);
  }
}
