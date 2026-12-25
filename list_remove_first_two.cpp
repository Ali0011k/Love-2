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
    Node *p = first;

    for (int i = 10; i <= 20; i += 5)
    {
        p->next = new Node{i, p, NULL};
        p = p->next;
    }

    for (int i = 0; i < 2; i++)
    {
        p = first;
        first = first->next;
        first->prev = NULL;
        delete p;
    }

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
