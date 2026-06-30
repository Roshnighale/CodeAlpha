#include <stdio.h>
#include< stdlib.h>


struct Student
{
    int id;
    char name [50];
    flat marks;
};
void addStudent(){
    FILE *fp = fopn("students.dat", "ab");
    struct Student s;
    printf("Enter student id: ");
    scanf("%d", &s.id);

    printf("Enter student name: ");
    scanf("%s", s.name);
    printf("Enter student marks: ");
    scanf("%f", &s.marks);
    fwrite(&s, sizeof(struct Student), 1, fp);
    fclose(fp);
    printf("Student added successfully.\n");
}

void displayStudents(){
    FILE *fp = fopen("students.dat", "rb");
    struct Student s;
    printf("Student List:\n");
    while(fread(&s, sizeof(struct Student), 1, fp) == 1){
        printf("ID: %d, Name: %s, Marks: %.2f\n", s.id, s.name, s.marks);
    }
    fclose(fp);
}

int main(){
    int choice;

    do
    {
        printf("\n1.Add Student");
        printf("\n2.Display Students");
        printf("\n3.Search Student");
        printf("\n4.Exit");
        printf("\nEnter Choice: ");
        scanf("%d", &choice);

        switch(choice)
        {
            case 1:
                addStudent();
                break;

            case 2:
                displayStudents();
                break;

            case 3:
                searchStudent();
                break;

            case 4:
                printf("Exiting...\n");
                break;

            default:
                printf("Invalid Choice!\n");
        }

    } while(choice != 4);

    return 0;
}