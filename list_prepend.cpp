#include <iostream>

using namespace std;

struct Node
{
    int info;
    Node *prev;
    Node *next;
};

int main()
{
    Node *first = new Node{5, NULL, NULL};
    Node *p = new Node{10, NULL, NULL};

    first->next = p;
    p->prev = first;

    Node *q = new Node{20, NULL, first};
    first->prev = q;
    first = q;

    q = new Node{30, NULL, first};
    first->prev = q;
    first = q;

    for (p = first; p != NULL; p = p->next)
        cout << p->info << " ";

    cout << endl;

    while (first != NULL)
    {
        Node *temp = first;
        first = first->next;
        delete temp;
    }

    return 0;
}
