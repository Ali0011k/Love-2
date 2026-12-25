#include <iostream>

using namespace std;

const int SIZE = 256;

class tree
{
    char info[SIZE];
public:
    tree();
    void preorder(int i);
    void inorder(int i);
    void postorder(int i);
};

tree::tree()
{
    for(int i=0; i<SIZE; i++)
        info[i]='\0';        // خانه خالی

    info[1]='A';
    info[2]='B';    info[3]='C';
    info[4]='D';    info[7]='E';
    info[9]='F';    info[14]='G';   info[15]='H';
    info[18]='I';   info[19]='J';   info[29]='K';   info[31]='L';
    info[37]='M';   info[58]='N';   info[59]='O';
    info[74]='P';   info[75]='Q';   info[118]='R';
    info[151]='S';
}
void tree::preorder(int i)
{
    if(i<SIZE && info[i])
    {
        cout<<info[i]<<" ";
        preorder(2*i);
        preorder(2*i+1);
    }
}
void tree::inorder(int i)
{
    if(i<SIZE && info[i])
    {
        inorder(2*i);
        cout<<info[i]<<" ";
        inorder(2*i+1);
    }
}
void tree::postorder(int i)
{
    if(i<SIZE && info[i])
    {
        postorder(2*i);
        postorder(2*i+1);
        cout<<info[i]<<" ";
    }
}
int main()
{
    tree t;
    cout<<"preorder : ";   t.preorder(1);
    cout<<"\ninorder  : "; t.inorder(1);
    cout<<"\npostorder: "; t.postorder(1);
    return 0;
}
