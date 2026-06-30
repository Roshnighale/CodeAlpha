#include <stdio.h>

struct Account
{
    int accountNo;
    char name[50];
    float balance;
};

void deposit(struct Account *acc)
{
    float amount;

    printf("Enter Deposit Amount: ");
    scanf("%f", &amount);

    acc->balance += amount;

    printf("Deposit Successful!\n");
}

void withdraw(struct Account *acc)
{
    float amount;

    printf("Enter Withdraw Amount: ");
    scanf("%f", &amount);

    if(amount > acc->balance)
    {
        printf("Insufficient Balance!\n");
    }
    else
    {
        acc->balance -= amount;
        printf("Withdrawal Successful!\n");
    }
}

void checkBalance(struct Account acc)
{
    printf("Current Balance: %.2f\n", acc.balance);
}

int main()
{
    struct Account acc = {1001, "John", 1000.0};

    int choice;

    do
    {
        printf("\n===== BANK MENU =====");
        printf("\n1. Deposit");
        printf("\n2. Withdraw");
        printf("\n3. Balance Enquiry");
        printf("\n4. Exit");
        printf("\nEnter Choice: ");
        scanf("%d", &choice);

        switch(choice)
        {
            case 1:
                deposit(&acc);
                break;

            case 2:
                withdraw(&acc);
                break;

            case 3:
                checkBalance(acc);
                break;

            case 4:
                printf("Thank You!\n");
                break;

            default:
                printf("Invalid Choice!\n");
        }

    } while(choice != 4);

    return 0;
}