#include <iostream>

using namespace std;

struct Node
{
    int data;
    Node *prev;
    Node *next;
};

int main()
{
    Node *first = new Node{5, NULL, NULL};
    Node *p = first;

    for (int i = 10; i <= 25; i += 5)
    {
        p->next = new Node{i, p, NULL};
        p = p->next;
    }

    int c = 0;

    for (p = first; p != NULL; p = p->next)
        c++;

    cout << c;

    
    while (first != NULL)
    {
        Node *temp = first;
        first = first->next;
        delete temp;
    }

    return 0;
}
