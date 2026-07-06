import React, { useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { PizzaItem, Topping } from "@/types";
import { useCart } from "@/context/CartContext";
import CustomizationModal from "./CustomizationModal";

interface PizzaCardProps {
  pizza: Omit<PizzaItem, "crust" | "toppings" | "quantity">;
  toppingsOptions: Topping[];
}

const PizzaCard: React.FC<PizzaCardProps> = ({ pizza, toppingsOptions }) => {
  const [open, setOpen] = useState(false);
  const { addItem } = useCart();

  const handleConfirm = (
    crust: PizzaItem["crust"],
    selectedToppings: Topping[]
  ) => {
    const customizationId = selectedToppings
      .map((t) => t.id)
      .sort()
      .join("-");
    const newItem: PizzaItem = {
      ...pizza,
      crust,
      toppings: selectedToppings,
      quantity: 1,
      id: `${pizza.id}-${crust}-${customizationId}`,
    };
    addItem(newItem);
  };

  return (
    <>
      <Card
        sx={{
          width: 280,
          borderRadius: 3,
          transition: "transform 0.2s, box-shadow 0.2s",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: 4,
          },
        }}
      >
        <CardMedia
          component="img"
          height="160"
          image={pizza.imageUrl}
          alt={pizza.name}
          sx={{ objectFit: "cover", borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
        />
        <CardContent>
          <Typography variant="h6" fontWeight={600}>
            {pizza.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            {pizza.description}
          </Typography>
          <Box mt={1}>
            <Typography variant="subtitle1" fontWeight="bold" color="primary">
              Rs.{pizza.basePrice.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            size="small"
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{
              backgroundColor: "#FFA500",
              "&:hover": {
                backgroundColor: "#FFB347",
              },
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: 2,
              px: 3,
            }}
          >
            Add to Cart
          </Button>
        </CardActions>
      </Card>

      <CustomizationModal
        open={open}
        onClose={() => setOpen(false)}
        pizza={pizza}
        toppingsOptions={toppingsOptions}
        onConfirm={(crust, selectedToppings) => {
          handleConfirm(crust, selectedToppings);
          setOpen(false);
        }}
      />
    </>
  );
};

export default PizzaCard;
