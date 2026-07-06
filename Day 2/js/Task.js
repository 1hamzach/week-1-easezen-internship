export default class Task {
  constructor(id, title, status = "pending") {
    this.id = id;
    this.title = title;
    this.status = status;
  }
}