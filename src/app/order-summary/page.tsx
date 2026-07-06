'use client';

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Container, Typography, Box, Button, Divider, Paper } from "@mui/material";

export default function OrderSummaryPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "N/A";
  const router = useRouter();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem("latestOrder");
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 12 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom color="primary" fontWeight="bold">
          Order Summary
        </Typography>
        
        <Typography variant="body1" sx={{ mt: 2 }}>
          Your order (ID: {orderId}) was placed successfully!
        </Typography>

        {order && (
          <>
            {/* Customer and Billing Information */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                Customer: {order.user.name} ({order.user.email})
              </Typography>
              <Typography variant="subtitle1" sx={{ mt: 1 }}>
                Billing Address: {order.billing.address}, {order.billing.city}, {order.billing.zip}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Items List */}
            <Typography variant="h6" fontWeight="bold">
              Items Purchased:
            </Typography>
            {order.items.map((item: any, idx: number) => (
              <Box key={idx} sx={{ mt: 1 }}>
                <Typography variant="body2">
                  - {item.name} x {item.quantity} (Rs.{item.basePrice} + toppings)
                </Typography>
              </Box>
            ))}

            <Typography variant="h6" sx={{ mt: 2 }} fontWeight="bold">
              Total Amount: Rs.{order.totalAmount.toFixed(2)}
            </Typography>
          </>
        )}

        {/* Back to Menu Button */}
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 4 }}
          fullWidth
          onClick={() => router.push("/menu")}
        >
          Back to Menu
        </Button>
      </Paper>
    </Container>
  );
}
