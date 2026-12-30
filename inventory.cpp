#include <iostream>
#include <string>
int main() {
    int stock = 5;
    std::string action;
    int n;
    while (std::cin >> action >> n) {
        if (action == "sell" && n > 0 && n <= stock) stock -= n;
        else if (action == "add" && n > 0 && n <= 1000000 - stock) stock += n;
        else { std::cout << "Declined\n"; continue; }
        std::cout << stock << " in stock\n";
    }
}
