package com.ecom.EcomSB.config;

import com.ecom.EcomSB.model.Category;
import com.ecom.EcomSB.model.Product;
import com.ecom.EcomSB.model.User;
import com.ecom.EcomSB.repositories.CategoryRepository;
import com.ecom.EcomSB.repositories.ProductRepository;
import com.ecom.EcomSB.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@Order(2)
public class DemoDataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public DemoDataSeeder(
            CategoryRepository categoryRepository,
            ProductRepository productRepository,
            UserRepository userRepository
    ) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        if (productRepository.count() > 0 || categoryRepository.count() > 0) {
            return;
        }

        User seller = userRepository.findByUserName("seller1")
                .orElseThrow(() -> new IllegalStateException("Seed seller user not found"));

        Category electronics = new Category();
        electronics.setCategoryName("Electronics");
        electronics = categoryRepository.save(electronics);

        Category fashion = new Category();
        fashion.setCategoryName("Fashion");
        fashion = categoryRepository.save(fashion);

        Category home = new Category();
        home.setCategoryName("Home Kitchen");
        home = categoryRepository.save(home);

        List<Product> demoProducts = new ArrayList<>();
        demoProducts.add(buildProduct("iPhone 16 Pro Max", "Premium phone with pro camera and long battery life", 12, 149999, 8, "2db03518-4ad2-4e08-a0bc-565fe449d312.jpg", electronics, seller));
        demoProducts.add(buildProduct("MacBook Air M3", "Lightweight laptop for college work and projects", 8, 134999, 10, "2dbd9de6-9b40-4099-9c1a-bc3b0e520943.jpg", electronics, seller));
        demoProducts.add(buildProduct("AirPods Pro", "Wireless earbuds with active noise cancellation", 25, 24999, 12, "9d064fec-2016-4f8e-8ca3-a53cff1a0428.jpg", electronics, seller));
        demoProducts.add(buildProduct("Classic Denim Jacket", "Stylish jacket for daily wear", 20, 3999, 15, "36b81240-c569-4282-b331-15beb6f5995b.jpg", fashion, seller));
        demoProducts.add(buildProduct("Running Sneakers", "Comfortable shoes for everyday use and sports", 30, 5999, 18, "be57755f-44ef-4e53-ae35-3ed270321996.jpg", fashion, seller));
        demoProducts.add(buildProduct("Electric Coffee Maker", "Quick brew machine for home and office", 14, 8999, 20, "dc19761b-c8fe-435e-93b3-65848da6bd72.jpg", home, seller));

        productRepository.saveAll(demoProducts);
    }

    private Product buildProduct(
            String productName,
            String description,
            Integer quantity,
            double price,
            double discount,
            String imageName,
            Category category,
            User seller
    ) {
        Product product = new Product();
        product.setProductName(productName);
        product.setDescription(description);
        product.setQuantity(quantity);
        product.setPrice(price);
        product.setDiscount(discount);
        product.setSpecialPrice(price - ((discount * 0.01) * price));
        product.setImage(imageName);
        product.setCategory(category);
        product.setUser(seller);
        return product;
    }
}