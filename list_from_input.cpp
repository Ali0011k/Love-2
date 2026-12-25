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
    Node *first = NULL, *p = NULL, *q;
    int n;
    cin >> n;

    for (int i = 1; i <= n; i++)
    {
        q = new Node;
        q->info = i;
        q->next = NULL;
        q->prev = p;

        if (first == NULL)
            first = q;
        else
            p->next = q;

        p = q;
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
