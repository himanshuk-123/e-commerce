package com.ecom.EcomSB.service;

import com.ecom.EcomSB.payload.OrderDTO;
import com.ecom.EcomSB.payload.OrderResponse;
import org.springframework.data.domain.Pageable;
import org.springframework.lang.NonNull;

public interface OrderService {
    OrderDTO placeOrder(String emailId, @NonNull Long addressId, String paymentMethod, String pgName, String pgPaymentId, String pgStatus, String pgResponseMessage);
    OrderResponse getAllOrders(Pageable pageable);
    OrderResponse getOrdersByEmail(String emailId, Pageable pageable);
}
