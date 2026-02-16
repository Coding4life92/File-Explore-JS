class FileSystemItem {
  constructor(name) {
    this.name = name;
  }
  render() {}
}

class File extends FileSystemItem {
  render() {
    const li = document.createElement("li");
    li.className = "file";

    if (this.name.endsWith(".js")) li.classList.add("js");
    if (this.name.endsWith(".html")) li.classList.add("html");
    if (this.name.endsWith(".css")) li.classList.add("css");
    if (this.name.endsWith(".md")) li.classList.add("md");

    const icon = document.createElement("span");
    icon.className = "file-icon";
    if (this.name.endsWith(".js")) icon.innerHTML = '<i class="fab fa-js"></i>';
    else if (this.name.endsWith(".html"))
      icon.innerHTML = '<i class="fab fa-html5"></i>';
    else if (this.name.endsWith(".css"))
      icon.innerHTML = '<i class="fab fa-css3-alt"></i>';
    else if (this.name.endsWith(".md"))
      icon.innerHTML = '<i class="fas fa-book"></i>';
    else icon.innerHTML = '<i class="fas fa-file"></i>';

    const text = document.createElement("span");
    text.className = "file-name";
    text.textContent = this.name;

    li.appendChild(icon);
    li.appendChild(text);

    li.addEventListener("click", (e) => {
      e.stopPropagation();
      setActiveItem(li);
    });

    return li;
  }
}

class Folder extends FileSystemItem {
  constructor(name) {
    super(name);
    this.children = [];
  }
  add(child) {
    this.children.push(child);
  }
  render() {
    const li = document.createElement("li");
    li.className = "folder";

    const icon = document.createElement("span");
    icon.className = "folder-icon";
    icon.innerHTML = '<i class="fas fa-folder"></i>';

    const text = document.createElement("span");
    text.className = "folder-name";
    text.textContent = this.name;

    li.appendChild(icon);
    li.appendChild(text);

    const ul = document.createElement("ul");
    ul.className = "tree";
    this.children.forEach((child) => ul.appendChild(child.render()));
    li.appendChild(ul);

    li.addEventListener("click", (e) => {
      e.stopPropagation();
      ul.classList.toggle("show");
      icon.innerHTML = ul.classList.contains("show")
        ? '<i class="fas fa-folder-open"></i>'
        : '<i class="fas fa-folder"></i>';
      setActiveItem(li);
    });

    return li;
  }
}

function setActiveItem(item) {
  document
    .querySelectorAll(".folder, .file")
    .forEach((el) => el.classList.remove("active"));
  item.classList.add("active");
}

// Build filesystem
const workspace = new Folder("Workspace");
const src = new Folder("src");
src.add(new File("index.html"));
src.add(new File("app.js"));

const components = new Folder("components");
components.add(new File("Header.js"));
components.add(new File("Footer.js"));
src.add(components);

const styles = new Folder("styles");
styles.add(new File("main.css"));
styles.add(new File("theme.css"));
src.add(styles);

const docs = new Folder("docs");
docs.add(new File("README.md"));
docs.add(new File("CONTRIBUTING.md"));

workspace.add(src);
workspace.add(docs);
workspace.add(new File("package.json"));
workspace.add(new File("webpack.config.js"));

// Render Workspace
document.getElementById("workspace-container").appendChild(workspace.render());

// Render Other Files below Workspace
const otherFiles = document.getElementById("other-files");
otherFiles.appendChild(new File("LICENSE").render());
otherFiles.appendChild(new File("README-OTHER.md").render());
