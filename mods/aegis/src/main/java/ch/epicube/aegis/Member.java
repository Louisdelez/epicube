package ch.epicube.aegis;

/** A guild member: display name plus three granular permission flags. Defaults: everything allowed. */
public final class Member {
    public String name = "";
    public boolean canBreak = true;
    public boolean canBuild = true;
    public boolean canContainer = true;

    public Member() {
    }

    public Member(String name) {
        this.name = name;
    }
}
