import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

const imageGalleryContainer = document.querySelector('.gallery');
const pageLoaderElement = document.querySelector('.loader');

const lightboxInstance = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

export function createGallery(imagesArray) {
  const galleryMarkup = imagesArray
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `
        <li class="gallery-item">
          <a class="gallery-link" href="${largeImageURL}">
            <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
          </a>
          <div class="info-panel">
            <p class="info-item"><b>Likes</b><span>${likes}</span></p>
            <p class="info-item"><b>Views</b><span>${views}</span></p>
            <p class="info-item"><b>Comments</b><span>${comments}</span></p>
            <p class="info-item"><b>Downloads</b><span>${downloads}</span></p>
          </div>
        </li>
      `;
      }
    )
    .join('');

  imageGalleryContainer.insertAdjacentHTML('beforeend', galleryMarkup);
  lightboxInstance.refresh();
}

export function clearGallery() {
  imageGalleryContainer.innerHTML = '';
}

export function showLoader() {
  if (pageLoaderElement) {
    pageLoaderElement.classList.remove('is-hidden');
  }
}

export function hideLoader() {
  if (pageLoaderElement) {
    pageLoaderElement.classList.add('is-hidden');
  }
}
