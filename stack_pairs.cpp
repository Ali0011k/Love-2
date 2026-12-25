#include <iostream>

using namespace std;

class stack
{
    struct node { int info; node *next; };
    node *top = nullptr;

public:
    bool empty() const { return top == nullptr; }
    void push(int x, int y);
    void pop(int &x, int &y, int &underflow);
};

void stack::push(int x, int y)
{
    node *p, *q;
    p = new node;
    p->info = x;
    p->next = top;
    q = new node;
    q->info = y;
    q->next = p;
    top = q;
}

void stack::pop(int &x, int &y, int &underflow){
    node *p, *q;
    underflow = 0;
    if (empty() || top->next == nullptr){
        underflow = 1;
        cout << "underflow";
    }
    else{
        p = top;
        q = top->next;
        x = p->info;
        y = q->info;
        top = q->next;
        delete p;
        delete q;
    }
}
