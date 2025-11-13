import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function DialogCompra({ open, onClose, carrito, total, handlerReservar }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle id="alert-dialog-title">
        {"¿Confirmar Reserva?"}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          Total de la reserva: <b>{total()}</b>
          <table className="table">
                <thead>
                <tr>
                    <th scope="col">Cantidad</th>
                    <th scope="col">Producto</th>
                    <th scope="col">Precio</th>
                </tr>
                </thead>
                {carrito?.map((product)=>(
                    <tbody className="item-compra">
                        <tr key={product.id}>
                            <th>{product.cant}</th>
                            <th>{product.title}</th>
                            <td>{product.cant*product.price}</td>
                        </tr>
                    </tbody>
                ))}
            </table>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          onClick={() => {
            onClose();
            handlerReservar()
          }}
          autoFocus
        >
          Encargar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
