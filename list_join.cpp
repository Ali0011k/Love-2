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
    Node *f1 = new Node{5, NULL, NULL};
    Node *p = f1;

    for (int i = 10; i <= 15; i += 5)
    {
        p->next = new Node{i, p, NULL};
        p = p->next;
    }

    Node *f2 = new Node{20, NULL, NULL};
    f2->next = new Node{25, f2, NULL};

    p->next = f2;
    f2->prev = p;

    for (p = f1; p != NULL; p = p->next)
        cout << p->info << " ";

    cout << endl;

    while (f1 != NULL)
    {
        Node *temp = f1;
        f1 = f1->next;
        delete temp;
    }

    return 0;
}
