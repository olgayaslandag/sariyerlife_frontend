// CSS side-effect importları ("./globals.css", "@fortawesome/.../styles.css") için
// tip bildirimi. Next derleyicisi bunları anlar ama VSCode'un TS dil sunucusu
// (farklı/gömülü TS sürümü veya eski önbellekle) TS2307 verebilir; bu bildirim
// editör bağımsız doğrular.
declare module "*.css";
