// C++17. Build with: g++ -std=c++17 dispatch.cpp -o dispatch
// Type add, send or quit. Orders leave in the sequence in which they arrived.
#include <iostream>
#include <queue>
#include <string>
int main() {
    std::queue<int> orders;
    int next = 101;
    for (int i = 0; i < 3; ++i) orders.push(next++);
    std::string action;
    std::cout << "Three orders ready. Enter add, send or quit.\n";
    while (std::cin >> action && action != "quit") {
        if (action == "add") {
            orders.push(next++);
            std::cout << "Added #" << orders.back();
        } else if (action == "send" && !orders.empty()) {
            std::cout << "Dispatched #" << orders.front();
            orders.pop();
        } else if (action == "send") {
            std::cout << "Queue empty";
        } else {
            std::cout << "Please enter add, send or quit";
        }
        std::cout << " | Waiting: " << orders.size() << '\n';
    }
}
