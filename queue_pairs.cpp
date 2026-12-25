#include <iostream>

using namespace std;

class queue
{
    struct node { int info; node *next; };
    node *front = nullptr;
    node *rear = nullptr;

public:
    void addq(int x, int y);
    void delq(int &x, int &y, int &underflow);
};

void queue::addq(int x, int y)
{
    node *p, *q;
    p = new node;
    q = new node;
    p->info = x;
    p->next = q;
    q->info = y;
    q->next = nullptr;
    if (front == nullptr)
        front = p;
    else
        rear->next = p;
    rear = q;
}

void queue::delq(int &x, int &y, int &underflow){
    node *p, *q;
    underflow = 0;
    if (front == nullptr || front->next == nullptr){
        underflow = 1;
        cout << "underflow";
    }
    else{
        p = front;
        q = front->next;
        x = p->info;
        y = q->info;
        front = q->next;
        if (front == nullptr)
            rear = nullptr;
        delete p;
        delete q;
    }
}
