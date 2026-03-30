import Swal from "sweetalert2";

export const Toast = Swal.mixin({
  title: "Confirmer la suppression",
  showDenyButton: true,
  showConfirmButton: true,
  confirmButtonText: "Oui",
  denyButtonText: "Non"
})

export const Toast_success = Swal.mixin({
  toast: true,
  position: "top-right",
  timer: 3000,
  timerProgressBar: true,
})