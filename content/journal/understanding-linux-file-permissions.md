## Read the mode bits

A typical `ls -l` entry starts with a file type followed by three permission triplets for owner, group and others. For a regular file, `rw-r-----` gives the owner read and write access, the group read access, and others no access. The numeric equivalent is `640`: read is 4, write is 2 and execute is 1.

| Bit | Regular file | Directory |
| --- | --- | --- |
| Read | Read file contents | List directory entries |
| Write | Modify file contents | Modify its entries, generally with search permission |
| Execute | Run the file when executable | Search the directory and access known names |

## Try it with a temporary file

Run these commands in a Linux shell where you can create temporary files. The example changes permissions only on a file it just created.

```sh
scratch=$(mktemp -d) || exit 1
printf '%s\n' 'practice note' > "$scratch/notes.txt"
chmod 640 "$scratch/notes.txt"
ls -l "$scratch/notes.txt"
```

### Remember parent directories

Access to a pathname requires search permission on the directories traversed. Deleting a file usually depends on permissions on its parent directory. The sticky bit can further restrict which users may remove entries in a shared directory. ACLs and mandatory access control can also affect the final result.

## References

- [GNU Coreutils manual on file permissions](https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html)
