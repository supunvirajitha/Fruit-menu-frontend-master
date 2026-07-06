'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Divider,
  Box,
  Alert,
  Paper,
} from '@mui/material';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { getLineTotal } from '@/types';
import CartItem from '@/components/CartItem';

export default function CartPage() {
  const { items, clearCart } = useCart();
  const router = useRouter();
  const [error, setError] = useState('');

  const totalPrice = items.reduce((sum, item) => sum + getLineTotal(item), 0);
  const isLoggedIn = true; // Replace with real auth check

  const handleCheckout = () => {
    setError('');

    if (!items.length) {
      setError('Cannot checkout with an empty cart');
      return;
    }

    if (!isLoggedIn) {
      setError('You must be logged in to checkout');
      setTimeout(() => router.push('/login'), 1500);
      return;
    }

    router.push('/checkout');
  };

  return (
    <Box sx={{ pt: 12, pb: 4, backgroundColor: "#fffbe6", minHeight: "100vh" }}>
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
            🛒 Your Cart
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {items.length === 0 ? (
            <Typography variant="body1" color="text.secondary">
              Your cart is empty.
            </Typography>
          ) : (
            <>
              <Box>
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </Box>

              <Divider sx={{ my: 3 }} />

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
              >
                <Typography variant="h6" fontWeight="bold">
                  Total: Rs.{totalPrice.toFixed(2)}
                </Typography>

                <Button
                  variant="contained"
                  onClick={handleCheckout}
                  sx={{
                    backgroundColor: '#FFA500',
                    color: '#fff',
                    fontWeight: 'bold',
                    '&:hover': {
                      backgroundColor: '#FFB84D',
                    },
                  }}
                >
                  Proceed to Checkout
                </Button>
              </Box>

              <Button
                variant="outlined"
                color="error"
                onClick={clearCart}
                sx={{ mt: 3 }}
              >
                Clear Cart
              </Button>
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
