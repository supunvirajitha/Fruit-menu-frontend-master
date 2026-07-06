"use client";
import React, { useState } from "react";
import { Container, Tabs, Tab, Box, Typography } from "@mui/material";
import { getPizzas, getToppings, PizzaProduct } from "@/utils/api";
import { Topping } from "@/types";
import PizzaCard from "@/components/PizzaCard";

export default function MenuPage() {
  const pizzas = getPizzas();
  const toppingsOptions: Topping[] = getToppings();

  const [category, setCategory] = useState<"Supreme" | "Regular" | "Classic">(
    "Supreme"
  );

  const filtered = pizzas.filter((p) => p.category === category);

  return (
    <Box sx={{ backgroundColor: "#fffbe6", minHeight: "100vh", pt: 10 }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          gutterBottom
          color="primary"
        >
          🍕 Our Fruit Menu
        </Typography>

        {/* Category Tabs */}
        <Tabs
          value={category}
          onChange={(_, value) => setCategory(value)}
          centered
          textColor="secondary"
          indicatorColor="secondary"
          sx={{
            mb: 4,
            "& .MuiTab-root": {
              fontWeight: "bold",
              fontSize: "1rem",
            },
          }}
        >
          
        </Tabs>

        {/* Product Cards */}
        <Box
          display="flex"
          flexWrap="wrap"
          justifyContent="center"
          gap={3}
        >
          {filtered.map((pizza: PizzaProduct) => (
            <PizzaCard
              key={pizza.id}
              pizza={pizza}
              toppingsOptions={toppingsOptions}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
